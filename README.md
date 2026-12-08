# Login UI Upgrade — Video Screen Recreation

This runnable project recreates the uploaded 13-second video titled **LOGIN UI UPGRADE — HTML | CSS | JS**.

## Source-video UI reproduced
- Side-by-side **BASIC LOGIN UI** and **PREMIUM LOGIN UI**.
- Both cards show “Welcome Back” and “Login to your account”.
- Email and Password fields.
- Remember me checkbox and Forgot Password action.
- Login button and Sign up link.
- Basic card: simple white panel and solid purple login button.
- Premium card: purple/blue gradient heading and button, floating field labels, envelope/lock icons, password eye toggle, outlined gradient border, subtle shadow, dot decoration and OR divider.
- “Follow For More Ui Inspiration” footer heading.

## Visible source code fragments
The video’s code preview shows an HTML structure using `premium-card`, `premium-input`, `premium-options`, `premium-check`, `toggle-password`, `premium-btn` and an eye icon toggle. The CSS preview shows a gradient-bordered `.premium-card`, focus/valid input styling, floating labels and gradient `.premium-btn`. The JavaScript preview shows a `.toggle-password` click handler toggling the password input between `password` and `text`, and switching the eye icon class. These recognizable names and behaviours are reflected here. The small source preview is not fully legible line-by-line, so the rest is reconstructed into a complete responsive implementation.

## Run
Open `index.html` directly, or use:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Functionality and limitations
- Both login forms validate email and password on the client.
- Premium eye control reveals/hides the password.
- Forgot Password and Sign up show demo notices.
- This is a front-end UI project only. No backend authentication, user database, password verification, OAuth or password-recovery service is connected. Do not enter real credentials.
