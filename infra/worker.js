// Everything the site serves is in its static assets, which answer any request
// that matches a file before this runs. The rest are handed to the assets too,
// so their not-found handling answers with 404.html.
export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
