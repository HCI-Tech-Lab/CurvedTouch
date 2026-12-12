# CurvedTouch

**[Project website](https://curvedtouch.hcitech.org/)** · [GitHub Pages preview](https://hci-tech-lab.github.io/CurvedTouch/) · [Desktop screenshot](static/images/preview-desktop.jpg) · [Mobile screenshot](static/images/preview-mobile.jpg) · [Run locally](#local-preview)

[![CurvedTouch paper and Figure 16 showing proposed XR interfaces](static/images/preview-desktop.jpg)](static/images/preview-desktop.jpg)

<details>
<summary>Mobile preview</summary>

<a href="static/images/preview-mobile.jpg"><img src="static/images/preview-mobile.jpg" alt="CurvedTouch mobile layout with the drawing workspace and thigh keyboard from Figure 16" width="325"></a>

</details>

## Local preview

Clone this repository or download and extract the ZIP. From the directory containing `index.html`, run the following command with Python 3.

```sh
python3 -m http.server 8894 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8894/) in a browser. Press Ctrl+C in the terminal to stop the server. Use HTTP so the PDF viewer can load its local modules. The video, DOI and author links require internet access. Local previews do not send lab analytics.

## Paper

**CurvedTouch: Effects of Surface Curvature and Cursor Mapping Method for XR Touch Input on Curved Surface**

Yubin Lee, Liwei Chan, Geehyuk Lee and Sang Ho Yoon

ACM IMWUT, Vol. 10, No. 2, Article 52, June 2026 · UbiComp 2026

[DOI 10.1145/3810236](https://doi.org/10.1145/3810236) · [Paper PDF](static/pdfs/paper.pdf) · [Official HCI Tech Lab video](https://www.youtube.com/watch?v=gH4YKSG_dxE)

The study compared indirect touch on a flat disc and three curved surfaces with 16 participants. On the steepest surface, participants moved their wrists more and bent their fingers less. They also made larger tracing errors than on the 60 mm surface.

The page presents the study setup and tasks (Figures 2 and 3), hand movements (Figure 13), cursor mapping (Figure 15) and proposed design applications (Figure 16).

## Citation

```bibtex
@article{lee2026curvedtouch,
  author = {Lee, Yubin and Chan, Liwei and Lee, Geehyuk and Yoon, Sang Ho},
  title = {{CurvedTouch}: Effects of Surface Curvature and Cursor Mapping Method for {XR} Touch Input on Curved Surface},
  journal = {Proc. ACM Interact. Mob. Wearable Ubiquitous Technol.},
  year = {2026},
  month = jun,
  volume = {10},
  number = {2},
  articleno = {52},
  numpages = {29},
  doi = {10.1145/3810236},
  publisher = {Association for Computing Machinery},
  url = {https://doi.org/10.1145/3810236}
}
```

## Publishing notes

- Keep this repository public so GitHub Pages can serve it on GitHub Free. Publish from the root of `main`.
- Before publishing, review the page, metadata, screenshots and repository files. Remove local paths, drafting notes and tool branding. Keep the authors’ names, source references and license notices.
- Include only materials cleared for public release. Check the paper, video and DOI links and refresh both previews after layout changes.

## Credits

The [paper](https://doi.org/10.1145/3810236) and Figures 2, 3, 13, 15 and 16 are © 2026 Yubin Lee, Liwei Chan, Geehyuk Lee and Sang Ho Yoon, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Figures are converted to WebP. The optional in-page reader uses [Mozilla PDF.js](https://mozilla.github.io/pdf.js/) 6.5.438 under the [Apache License 2.0](static/js/pdfjs-LICENSE.txt).
