(function () {
	"use strict";

	var filterButtons = document.querySelectorAll(".filter-button");
	var projectCards = document.querySelectorAll(".project-card");
	var projectCount = document.getElementById("project-count");
	var emptyMessage = document.getElementById("filter-empty");
	var trackButtons = document.querySelectorAll(".track-button");
	var trackTitle = document.getElementById("music-track");
	var trackArtist = document.getElementById("music-artist");
	var artImage = document.getElementById("music-art");
	var year = document.getElementById("current-year");
	var tracks = [
		{ title: "Die For You", artist: "Joji", theme: "smithereens", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bd/ea/64/bdea6430-dc8f-cf48-a233-8724534b7a2f/093624864387_Cover.jpg/592x592bb.webp", coverAlt: "SMITHEREENS album cover by Joji" },
		{ title: "Dracula", artist: "Tame Impala", theme: "dracula", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/36/be/b4/36beb41f-c644-55cb-9fbb-bf0622a66653/196873644783.jpg/512x512bb.jpg", coverAlt: "Dracula single cover by Tame Impala" },
		{ title: "See You Again", artist: "Tyler, The Creator", theme: "see-you-again", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/fd/fd/8c/fdfd8c26-b8f9-4768-41d3-b24773250c65/886446605814.jpg/600x600bb.jpg", coverAlt: "Flower Boy album cover by Tyler, The Creator" },
		{ title: "Hong Kong", artist: "The Weeknd feat. Faye Wong", theme: "hong-kong", artwork: "https://i1.sndcdn.com/artworks-ivzDRlzL6gtPwnFt-FU2IjQ-t500x500.jpg", coverAlt: "Hong Kong cover art featuring The Weeknd and Faye Wong" }
	];

	if (year) {
		year.textContent = new Date().getFullYear();
	}

	document.querySelectorAll("[data-dialog]").forEach(function (trigger) {
		var dialog = document.getElementById(trigger.getAttribute("data-dialog"));
		if (!dialog) {
			return;
		}

		trigger.addEventListener("click", function () {
			if (!dialog.open) {
				dialog.showModal();
			}
		});
	});

	document.querySelectorAll(".floating-panel").forEach(function (dialog) {
		var closeButton = dialog.querySelector("[data-dialog-close]");
		if (closeButton) {
			closeButton.addEventListener("click", function () {
				dialog.close();
			});
		}

		dialog.addEventListener("keydown", function (event) {
			if (event.key === "Escape") {
				event.preventDefault();
				dialog.close();
			}
		});

		dialog.addEventListener("click", function (event) {
			if (event.target === dialog) {
				dialog.close();
			}
		});
	});

	trackButtons.forEach(function (button) {
		button.addEventListener("click", function () {
			var track = tracks[Number(button.getAttribute("data-track"))];
			if (!track) {
				return;
			}

			document.documentElement.setAttribute("data-theme", track.theme);
			trackTitle.textContent = track.title;
			trackArtist.textContent = track.artist;
			artImage.src = track.artwork;
			artImage.alt = track.coverAlt;

			trackButtons.forEach(function (trackButton) {
				var isSelected = trackButton === button;
				trackButton.classList.toggle("is-selected", isSelected);
				trackButton.setAttribute("aria-pressed", String(isSelected));
			});
		});
	});

	filterButtons.forEach(function (button) {
		button.addEventListener("click", function () {
			var filter = button.getAttribute("data-filter");
			var visibleCount = 0;

			filterButtons.forEach(function (filterButton) {
				var isActive = filterButton === button;
				filterButton.classList.toggle("is-active", isActive);
				filterButton.setAttribute("aria-pressed", String(isActive));
			});

			projectCards.forEach(function (card) {
				var categories = card.getAttribute("data-categories").split(/\s+/);
				var isVisible = filter === "all" || categories.indexOf(filter) !== -1;
				card.hidden = !isVisible;
				if (isVisible) {
					visibleCount += 1;
				}
			});

			projectCount.textContent = visibleCount + (visibleCount === 1 ? " project" : " projects");
			emptyMessage.hidden = visibleCount !== 0;
		});
	});
})();
