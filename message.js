

/* =========================================================
   FLEX MESSAGE — NOTES
   Text + optional music note composer
   ========================================================= */

(() => {
  "use strict";

  const modal = document.getElementById("flex-note-modal");
  const textInput = document.getElementById("flex-note-text");
  const counter = document.getElementById("flex-note-counter");
  const musicInput = document.getElementById("flex-note-music-input");
  const musicName = document.getElementById("flex-note-music-name");
  const audioPreview = document.getElementById("flex-note-audio-preview");
  const saveButton = document.getElementById("flex-note-save");

  const selfConnection = document.querySelector(
    '.connection-item-self[data-user-id="current-user"]'
  );

  if (
    !modal ||
    !textInput ||
    !counter ||
    !musicInput ||
    !musicName ||
    !audioPreview ||
    !saveButton
  ) {
    console.warn(
      "[FLEX Notes] Note composer elements not found."
    );
    return;
  }

  let selectedMusic = null;
  let musicObjectUrl = null;

  function updateCounter() {
    const length = textInput.value.length;

    counter.textContent = `${length} / 180`;

    saveButton.disabled =
      length === 0 && !selectedMusic;
  }

  function openNote() {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("flex-note-open");

    window.setTimeout(() => {
      textInput.focus();
    }, 30);
  }

  function clearMusic() {
    selectedMusic = null;

    if (musicObjectUrl) {
      URL.revokeObjectURL(musicObjectUrl);
      musicObjectUrl = null;
    }

    musicInput.value = "";

    musicName.textContent = "Optional";

    audioPreview.hidden = true;
    audioPreview.removeAttribute("src");
  }

  function closeNote() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("flex-note-open");
  }

  function updateSelfNoteState(note) {
    if (!selfConnection) return;

    const status = selfConnection.querySelector(
      ".connection-status"
    );

    const avatarWrap = selfConnection.querySelector(
      ".connection-avatar-wrap"
    );

    if (status) {
      status.textContent = note ? "Note added" : "Add Note";
      status.classList.toggle(
        "connection-status-note",
        Boolean(note)
      );
    }

    if (avatarWrap) {
      avatarWrap.classList.toggle(
        "has-note",
        Boolean(note)
      );
    }

    selfConnection.classList.toggle(
      "has-note",
      Boolean(note)
    );
  }

  function loadSavedNote() {
    try {
      const raw = localStorage.getItem(
        "flex_message_note"
      );

      if (!raw) return null;

      const note = JSON.parse(raw);

      if (
        !note ||
        typeof note !== "object"
      ) {
        return null;
      }

      return note;
    } catch (error) {
      console.warn(
        "[FLEX Notes] Could not read saved note.",
        error
      );

      return null;
    }
  }

  function saveNote() {
    const text = textInput.value.trim();

    if (!text && !selectedMusic) {
      return;
    }

    const note = {
      text,
      musicName: selectedMusic
        ? selectedMusic.name
        : "",
      savedAt: Date.now()
    };

    try {
      localStorage.setItem(
        "flex_message_note",
        JSON.stringify(note)
      );

      updateSelfNoteState(note);

      document.dispatchEvent(
        new CustomEvent(
          "flex:note-saved",
          {
            detail: note,
            bubbles: true
          }
        )
      );

      closeNote();

    } catch (error) {
      console.error(
        "[FLEX Notes] Save failed.",
        error
      );
    }
  }


  /* ---------------------------------------------------------
     OPEN — YOUR PROFILE NOTE BUTTON
  --------------------------------------------------------- */

  document.addEventListener(
    "click",
    (event) => {

      const noteButton =
        event.target.closest(
          '[data-action="add-note"]'
        );

      if (!noteButton) return;

      event.preventDefault();
      event.stopPropagation();

      openNote();
    },
    true
  );


  /* ---------------------------------------------------------
     CLOSE
  --------------------------------------------------------- */

  modal.addEventListener(
    "click",
    (event) => {

      if (
        event.target.closest(
          "[data-note-close]"
        )
      ) {
        closeNote();
      }

    }
  );


  /* ---------------------------------------------------------
     TEXT
  --------------------------------------------------------- */

  textInput.addEventListener(
    "input",
    updateCounter
  );


  /* ---------------------------------------------------------
     MUSIC
  --------------------------------------------------------- */

  musicInput.addEventListener(
    "change",
    () => {

      const file =
        musicInput.files?.[0];

      if (!file) {
        clearMusic();
        updateCounter();
        return;
      }

      if (
        !file.type ||
        !file.type.startsWith("audio/")
      ) {
        clearMusic();

        window.alert(
          "Please choose an audio file."
        );

        updateCounter();
        return;
      }

      selectedMusic = file;

      musicName.textContent =
        file.name;

      if (musicObjectUrl) {
        URL.revokeObjectURL(
          musicObjectUrl
        );
      }

      musicObjectUrl =
        URL.createObjectURL(file);

      audioPreview.src =
        musicObjectUrl;

      audioPreview.hidden = false;

      updateCounter();
    }
  );


  /* ---------------------------------------------------------
     SAVE
  --------------------------------------------------------- */

  saveButton.addEventListener(
    "click",
    saveNote
  );


  /* ---------------------------------------------------------
     ESCAPE
  --------------------------------------------------------- */

  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "Escape" &&
        !modal.hidden
      ) {
        closeNote();
      }

    }
  );


  /* ---------------------------------------------------------
     INITIAL STATE
  --------------------------------------------------------- */

  const savedNote =
    loadSavedNote();

  if (savedNote) {
    updateSelfNoteState(
      savedNote
    );
  }

  updateCounter();

  console.log(
    "[FLEX Notes] Notes controller initialized."
  );

})();
