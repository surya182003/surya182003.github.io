# Surya Prakash Vellingiri | Portfolio

[![Surya Prakash Vellingiri, full-stack and data engineer in Cork, Ireland](assets/img/social-card.png)](https://surya182003.github.io/)

**Live site: [surya182003.github.io](https://surya182003.github.io/)**

The source for my personal portfolio. I'm a full-stack and data engineer studying for an MSc in Computing Science at University College Cork, and previously worked at Deloitte.

## What's on the site

- **Projects:** [RunoffPulse Ireland](https://github.com/surya182003/runoff-pulse-ireland) (3rd place, Ocean Hackathon Cork), [UrbanGrid](https://github.com/surya182003/urbangrid), [SpendGPT](https://github.com/surya182003/SpendGPT) and earlier work
- **Experience, education and skills**
- **[Certificates and awards](https://surya182003.github.io/certificates.html):** including SnowPro Advanced: Data Analyst, with links to verify them at the issuer where available
- **Resume:** [PDF](https://surya182003.github.io/assets/Surya-Prakash-Vellingiri-Resume.pdf)

## How it's built

Plain HTML, CSS and JavaScript, with no framework, dependencies or build step. It is hosted on GitHub Pages.

- Responsive layout that works from small phones to desktop
- Light and dark themes that follow the visitor's system setting
- Hero illustration drawn in inline SVG, inspired by the houses of Cobh on Cork Harbour
- Recent repositories loaded from the GitHub API, with a static list if it can't be reached
- Certificate viewer with keyboard navigation and a link to each certificate

## Project structure

```text
├── index.html                 Home page
├── certificates.html          Certificates and awards
└── assets/
    ├── Surya-Prakash-Vellingiri-Resume.pdf
    ├── certificates/          Certificate images and PDFs
    │   └── preview/           Thumbnails
    ├── css/site.css           All styles, for both themes
    ├── img/                   Photo, project and social images
    └── js/
        ├── site.js            Recent GitHub repositories
        └── certificates.js    Certificate viewer
```

## Run it locally

```bash
git clone https://github.com/surya182003/surya182003.github.io.git
cd surya182003.github.io
python -m http.server 8000
```

Then open <http://localhost:8000>. Changes pushed to `main` are published automatically.

To update the photo or resume, replace `assets/img/profile.jpeg` or `assets/Surya-Prakash-Vellingiri-Resume.pdf` and keep the same file name.

## Contact

[Email](mailto:surya182003t@gmail.com) · [LinkedIn](https://linkedin.com/in/surya182003) · [GitHub](https://github.com/surya182003) · [Credly](https://www.credly.com/users/surya-prakash-vellingiri)

## License

The code is available under the [MIT License](LICENSE).
