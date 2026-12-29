# Filipe Rael Ribeiro — Portfolio

[Live portfolio](https://raelribeiro.vercel.app) · Português / English

Serve with python -m http.server 8000 and open http://localhost:8000. Project links and profile facts live in index.html.

The assistant works without a model. Visitors can opt into in-browser generation with Qwen2.5-0.5B-Instruct (q8, about 515 MB) via Transformers.js in model.js. Model assets are downloaded from Hugging Face and jsDelivr. Questions are processed locally. The model generates a passage index. Only verbatim profile text is displayed to avoid invented claims. Closing the page or disabling AI stops the worker.

Deploy index.html and model.js as static files on Vercel.
