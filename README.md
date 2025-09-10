# Glass Auth Form
A simple login/sign-up form using HTML, CSS, and vanilla JavaScript.

## Features

Glassmorphism card with dark background
Centered layout that adapts to viewport height (no internal scrolling)
Fields: Full Name, Email, Phone, Password, Confirm Password
Phone mask: (DD) 9XXXX-XXXX while typing
Password visibility toggle (SVG eye icon)
Password strength meter (length-based: weak/medium/strong)
Basic client-side validation with clear error states

## Validation Rules

Full Name Required:

Letters and spaces only
At least two words
Regex: ^[A-Za-zÀ-ÿ]+(?: [A-Za-zÀ-ÿ]+)+$

Email Required:

Basic email format
Regex: ^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$

Phone (Brazil, mobile) Required:

Format: (11) 91234-5678
Regex: ^\(\d{2}\) 9\d{4}-\d{4}$

Password Required:

8–16 characters
Strength meter considers length only
Confirm Password
Must match Password

Use branches for experiments and open pull requests for changes

##License

Add a license file if you intend to distribute or reuse this code.
