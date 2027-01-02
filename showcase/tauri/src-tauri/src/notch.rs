// The island (overlay.place "notch"): where each screen's camera housing is. macOS is asked for the screen's own
// measures (NSScreen: frame, safeAreaInsets, auxiliaryTopLeftArea, auxiliaryTopRightArea): numbers about the screen's
// shape, nothing that is on it, and no permission is needed. Read on the main thread, kept here, and handed to the
// page with the screen's edges (safe_js). A screen without a notch, macOS before 12, Linux: none, and the page
// takes the top centre.
use std::sync::Mutex;

/// A screen as macOS measures it, in points: its frame with the top-left corner as Tauri gives it (y down, from the
/// main screen's top), the height the camera housing takes at the top, and how wide the strips of menu bar to its
/// left and right are (none: no such strip).
#[cfg_attr(not(target_os = "macos"), allow(dead_code))] // read on macOS only
#[derive(Clone, Copy, Debug, PartialEq)]
pub(crate) struct Screen {
    pub x: f64,
    pub y: f64,
    pub w: f64,
    pub h: f64,
    pub inset_top: f64,
    pub left_w: Option<f64>,
    pub right_w: Option<f64>,
}

/// The notch of a screen: [from the screen's left edge, width, height] in points. None: it has none.
pub(crate) fn notch_box(s: &Screen) -> Option<[f64; 3]> {
    let (l, r) = (s.left_w?, s.right_w?);
    let w = s.w - l - r;
    let sane = [s.w, s.inset_top, l, r].iter().all(|v| v.is_finite());
    if !sane || s.inset_top <= 0.0 || l <= 0.0 || r <= 0.0 || w <= 0.0 {
        return None;
    }
    Some([l, w, s.inset_top])
}

/// The notch of the screen whose top-left corner and size these are (points), among those read.
pub(crate) fn find(screens: &[Screen], x: f64, y: f64, w: f64, h: f64) -> Option<[f64; 3]> {
    let near = |a: f64, b: f64| (a - b).abs() <= 1.0;
    screens.iter().find(|s| near(s.x, x) && near(s.y, y) && near(s.w, w) && near(s.h, h)).and_then(notch_box)
}

static SCREENS: Mutex<Vec<Screen>> = Mutex::new(Vec::new());

/// The notch of that screen, as last read.
pub(crate) fn of(x: f64, y: f64, w: f64, h: f64) -> Option<[f64; 3]> {
    find(&SCREENS.lock().unwrap(), x, y, w, h)
}

/// Reads the screens again. On the main thread only.
pub(crate) fn refresh() {
    #[cfg(target_os = "macos")]
    {
        let now = mac::screens();
        *SCREENS.lock().unwrap() = now;
    }
}

#[cfg(target_os = "macos")]
mod mac {
    use super::Screen;
    use objc2::encode::{Encode, Encoding};
    use objc2::rc::autoreleasepool;
    use objc2::runtime::{AnyObject, Bool};
    use objc2::{class, msg_send, sel};

    #[repr(C)]
    #[derive(Clone, Copy)]
    struct Point {
        x: f64,
        y: f64,
    }
    #[repr(C)]
    #[derive(Clone, Copy)]
    struct Size {
        w: f64,
        h: f64,
    }
    #[repr(C)]
    #[derive(Clone, Copy)]
    struct Rect {
        origin: Point,
        size: Size,
    }
    #[repr(C)]
    #[derive(Clone, Copy)]
    struct Insets {
        top: f64,
        left: f64,
        bottom: f64,
        right: f64,
    }
    unsafe impl Encode for Point {
        const ENCODING: Encoding = Encoding::Struct("CGPoint", &[f64::ENCODING, f64::ENCODING]);
    }
    unsafe impl Encode for Size {
        const ENCODING: Encoding = Encoding::Struct("CGSize", &[f64::ENCODING, f64::ENCODING]);
    }
    unsafe impl Encode for Rect {
        const ENCODING: Encoding = Encoding::Struct("CGRect", &[Point::ENCODING, Size::ENCODING]);
    }
    unsafe impl Encode for Insets {
        const ENCODING: Encoding = Encoding::Struct("NSEdgeInsets", &[f64::ENCODING, f64::ENCODING, f64::ENCODING, f64::ENCODING]);
    }

    pub(super) fn screens() -> Vec<Screen> {
        autoreleasepool(|_| unsafe {
            let list: *mut AnyObject = msg_send![class!(NSScreen), screens];
            if list.is_null() {
                return Vec::new();
            }
            let n: usize = msg_send![list, count];
            // AppKit measures up from the bottom of the main screen (the first in the list); Tauri down from its top.
            let mut main_h = 0.0;
            let mut out = Vec::with_capacity(n);
            for i in 0..n {
                let s: *mut AnyObject = msg_send![list, objectAtIndex: i];
                if s.is_null() {
                    continue;
                }
                let f: Rect = msg_send![s, frame];
                if i == 0 {
                    main_h = f.size.h;
                }
                // macOS 12 and later know the camera housing; before that no Mac had one.
                let knows: Bool = msg_send![s, respondsToSelector: sel!(auxiliaryTopLeftArea)];
                let (inset_top, left_w, right_w) = if knows.as_bool() {
                    let insets: Insets = msg_send![s, safeAreaInsets];
                    let l: Rect = msg_send![s, auxiliaryTopLeftArea];
                    let r: Rect = msg_send![s, auxiliaryTopRightArea];
                    let strip = |a: Rect| (a.size.w > 0.0 && a.size.h > 0.0).then_some(a.size.w);
                    (insets.top, strip(l), strip(r))
                } else {
                    (0.0, None, None)
                };
                out.push(Screen { x: f.origin.x, y: main_h - (f.origin.y + f.size.h), w: f.size.w, h: f.size.h, inset_top, left_w, right_w });
            }
            out
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    // Made-up screens, in points. A laptop's, with a camera housing 200 wide and 36 high in the middle; a desk
    // screen to its right without one; and one above it.
    const LAPTOP: Screen = Screen { x: 0.0, y: 0.0, w: 1500.0, h: 980.0, inset_top: 36.0, left_w: Some(650.0), right_w: Some(650.0) };
    const DESK: Screen = Screen { x: 1500.0, y: -100.0, w: 1920.0, h: 1080.0, inset_top: 0.0, left_w: None, right_w: None };
    const ABOVE: Screen = Screen { x: 0.0, y: -1440.0, w: 2560.0, h: 1440.0, inset_top: 0.0, left_w: None, right_w: None };

    #[test]
    fn a_notch_is_the_gap_between_the_two_strips() {
        assert_eq!(notch_box(&LAPTOP), Some([650.0, 200.0, 36.0]));
        // not in the middle: it is where the strips leave it
        assert_eq!(notch_box(&Screen { left_w: Some(600.0), right_w: Some(690.0), ..LAPTOP }), Some([600.0, 210.0, 36.0]));
    }

    #[test]
    fn a_screen_without_one_has_none() {
        assert_eq!(notch_box(&DESK), None);
        assert_eq!(notch_box(&ABOVE), None);
        // one strip only, no height, strips as wide as the screen, or a number that is none: no notch, never a guess
        assert_eq!(notch_box(&Screen { right_w: None, ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { left_w: None, ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { inset_top: 0.0, ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { inset_top: -4.0, ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { left_w: Some(750.0), right_w: Some(750.0), ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { left_w: Some(900.0), right_w: Some(900.0), ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { left_w: Some(0.0), ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { inset_top: f64::NAN, ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { left_w: Some(f64::INFINITY), ..LAPTOP }), None);
        assert_eq!(notch_box(&Screen { w: f64::NAN, ..LAPTOP }), None);
    }

    #[test]
    fn each_screen_gets_its_own() {
        let all = [LAPTOP, DESK, ABOVE];
        assert_eq!(find(&all, 0.0, 0.0, 1500.0, 980.0), Some([650.0, 200.0, 36.0]));
        assert_eq!(find(&all, 1500.0, -100.0, 1920.0, 1080.0), None, "the screen beside it has none");
        assert_eq!(find(&all, 0.0, -1440.0, 2560.0, 1440.0), None);
        // half a point of rounding is the same screen; another place or size is not
        assert_eq!(find(&all, 0.4, -0.4, 1500.0, 980.5), Some([650.0, 200.0, 36.0]));
        assert_eq!(find(&all, 0.0, 0.0, 1728.0, 1117.0), None, "a screen not read yet has none");
        assert_eq!(find(&all, 3420.0, 0.0, 1500.0, 980.0), None);
        assert_eq!(find(&[], 0.0, 0.0, 1500.0, 980.0), None);
    }

    /// The real call, on whatever screens this Mac has: it answers, and every notch it reports lies inside its screen.
    #[cfg(target_os = "macos")]
    #[test]
    fn the_screens_of_this_mac_can_be_read() {
        for s in mac::screens() {
            assert!(s.w > 0.0 && s.h > 0.0 && s.inset_top >= 0.0, "{s:?}");
            if let Some([x, w, h]) = notch_box(&s) {
                assert!(x > 0.0 && w > 0.0 && x + w < s.w && h > 0.0 && h < s.h / 4.0, "{s:?}");
            }
        }
    }
}
