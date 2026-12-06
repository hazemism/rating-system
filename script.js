//listening activity
const song = document.getElementById("song");

fetch("https://api.listenbrainz.org/1/user/hazem./playing-now")
  .then((res) => {
    if (!res.ok) {
      throw new Error("ListenBrainz request failed");
    }
    return res.json();
  })
  .then((data) => {
    const listen = data.payload?.listens?.[0] || data.payload?.playing_now;

    if (!listen || !listen.track_metadata) {
      song.style.display = "none";
      return;
    }

    const { track_name, artist_name } = listen.track_metadata;
    song.innerText =
      "★ now listening to ---> " + track_name + " - " + artist_name;
  })
  .catch((error) => {
    song.innerText = "";
    console.error(error);
  });