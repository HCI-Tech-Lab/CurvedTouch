# CurvedTouch

**Preview** · [Desktop screenshot](static/images/preview-desktop.jpg) · [Mobile screenshot](static/images/preview-mobile.jpg) · [Run locally](#local-preview)

[![Desktop preview of CurvedTouch, with an interactive model of the swipe and its projection](static/images/preview-desktop.jpg)](static/images/preview-desktop.jpg)

<details>
<summary>Mobile preview</summary>

<a href="static/images/preview-mobile.jpg"><img src="static/images/preview-mobile.jpg" alt="CurvedTouch mobile layout with surface controls below the title and links" width="325"></a>

</details>

## Local preview

This repository is private. The screenshots above show this revision. The custom domain may still serve an earlier version.

Clone this repository or download and extract the ZIP. From the directory containing `index.html`, run the following command with Python 3.

```sh
python3 -m http.server 8894 --bind 127.0.0.1
```

If the system Python on macOS prompts for developer tools, you can use the Python bundled with Codex when available.

```sh
"$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3" -m http.server 8894 --bind 127.0.0.1
```

Open [the interactive preview](http://127.0.0.1:8894/) in a browser. Press Ctrl+C in the terminal to stop the server. Use HTTP so the PDF viewer can load its local modules. The video, DOI and author links require internet access. Local previews do not send lab analytics.

Select **Flat**, **75 mm**, **60 mm** or **45 mm** to compare a 60 mm swipe with its planar projection. For a swipe centered on the apex, the projection is `2R sin(30/R)` mm, with the angle in radians. The figure illustrates the mapping geometry. Participant results are described in the paper.

## Paper

**CurvedTouch: Effects of Surface Curvature and Cursor Mapping Method for XR Touch Input on Curved Surface**

Yubin Lee, Liwei Chan, Geehyuk Lee and Sang Ho Yoon

ACM IMWUT, Vol. 10, No. 2, Article 52, June 2026 · UbiComp 2026

[DOI 10.1145/3810236](https://doi.org/10.1145/3810236) · [Paper PDF](static/pdfs/paper.pdf) · [Official HCI Tech Lab video](https://www.youtube.com/watch?v=gH4YKSG_dxE)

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

## Credits

The [paper](https://doi.org/10.1145/3810236) and Figures 2, 3 and 16 are © 2026 Yubin Lee, Liwei Chan, Geehyuk Lee and Sang Ho Yoon, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Figures are converted to WebP. The optional in-page reader uses [Mozilla PDF.js](https://mozilla.github.io/pdf.js/) 6.5.438 under the [Apache License 2.0](static/js/pdfjs-LICENSE.txt).
