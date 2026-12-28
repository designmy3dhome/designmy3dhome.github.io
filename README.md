# Design My 3D Home

Website of Design My 3D Home: a 2D house plan becomes a 3D home you can walk through and change before building.

Live page: https://designmy3dhome.github.io/

| File | What it holds |
| --- | --- |
| `index.html` | Page text, prices, share thumbnail tags |
| `app.js` | WhatsApp number (first line), Telugu text, scroll story, client pages |
| `scene.js` | The 3D world: three sample homes with five elevations each, walking, street, phone, logo |
| `style.css` | Colours and layout |
| `img/share.jpg` | Thumbnail shown when the link is shared |

The sample homes open directly at `#vihaan-villa`, `#lakshmi-nivasam` and `#anvika-heights`. Add `/walk` to start walking inside.

No build step. After changing a file, raise the `?v=` number in `index.html` so visitors get it at once. Serve the folder with any static host.
