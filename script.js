/listening activity/;
fetch("https://api.listenbrainz.org/1/user/hazem./playing-now")
  .then((res) => res.json())
  .then((data) => {
    const song = document.getElementById("song");
    const listen = data.payload.listens[0];

    if (!listen) {
      song.style.display = "none";
      return;
    }

    const { track_name, artist_name } = listen.track_metadata;
    song.innerText =
      "★ now listening to ---> " + track_name + " - " + artist_name;
  })
  .catch((error) => {
    document.getElementById("song").innerText = "";
    console.error(error);
  });

/watching activity/;
const TRAKT_CLIENT_ID =
  "91887e3e23bc9c17be6fbdf0a87ca5978a847d7099322b0f15d6e0ca5b9303ea";
const TRAKT_USERNAME = "hazemx";

fetch(`https://api.trakt.tv/users/${TRAKT_USERNAME}/watching`, {
  headers: {
    "Content-Type": "application/json",
    "trakt-api-version": "2",
    "trakt-api-key": TRAKT_CLIENT_ID,
  },
})
  .then((res) => (res.status === 204 ? null : res.json()))
  .then((data) => {
    const trakt = document.getElementById("watch");

    if (!data) {
      trakt.textContent = "";
      return;
    }

    if (data.type === "movie") {
      trakt.textContent = `★ watching ---> ${data.movie.title} (${data.movie.year})`;
    } else if (data.type === "episode") {
      trakt.textContent = `★ watching ---> ${data.show.title} S${data.episode.season}E${data.episode.number}: ${data.episode.title}`;
    } else {
      trakt.textContent = "";
    }
  })
  .catch(() => {
    document.getElementById("trakt-now").textContent = "";
  });
