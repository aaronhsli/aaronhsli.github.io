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

	var flowChart = document.querySelector(".flow-chart");
	if (flowChart) {
		var flowSegments = Array.prototype.slice.call(flowChart.querySelectorAll(".investment-price-mark"));
		var flowDot = flowChart.querySelector(".investment-dot");
		var flowPaths = [
			[
				{ color: "down", d: "M12 40 C24 40 33 51 48 51" },
				{ color: "down", d: "M48 51 C59 51 63 40 75 40" },
				{ color: "up", d: "M75 40 C94 40 101 21 121 22 S135 25 145 22" },
				{ color: "up", d: "M145 22 C160 22 164 37 172 40" },
				{ color: "down", d: "M172 40 C181 40 186 42 196 42" },
				{ color: "down", d: "M196 42 C207 42 211 40 220 40" },
				{ color: "up", d: "M220 40 C239 40 247 18 269 19 S288 26 300 18" }
			],
			[
				{ color: "up", d: "M12 40 C24 40 29 24 48 23 S64 21 75 24" },
				{ color: "up", d: "M75 24 C90 25 95 39 104 40" },
				{ color: "down", d: "M104 40 C112 40 117 52 130 52" },
				{ color: "down", d: "M130 52 C147 52 149 40 160 40" },
				{ color: "up", d: "M160 40 C180 40 187 20 208 20 S239 30 255 22 S286 16 300 18" }
			],
			[
				{ color: "down", d: "M12 40 C24 40 28 49 43 50 S59 47 68 48" },
				{ color: "down", d: "M68 48 C84 48 87 54 102 55 S122 52 132 51" },
				{ color: "down", d: "M132 51 C147 51 152 40 164 40" },
				{ color: "up", d: "M164 40 C184 40 192 29 211 26 S239 22 252 24" },
				{ color: "up", d: "M252 24 C270 25 280 14 300 16" }
			],
			[
				{ color: "up", d: "M12 40 C27 40 30 30 47 29 S62 32 74 31" },
				{ color: "up", d: "M74 31 C92 30 96 20 114 19 S136 23 147 21" },
				{ color: "up", d: "M147 21 C165 19 170 33 187 34 S206 28 218 29" },
				{ color: "up", d: "M218 29 C237 30 246 18 261 19 S286 15 300 15" }
			],
			[
				{ color: "down", d: "M12 40 C25 41 31 55 47 54 S63 49 72 49" },
				{ color: "down", d: "M72 49 C89 49 92 40 104 40" },
				{ color: "up", d: "M104 40 C123 40 128 28 145 27 S164 31 175 29" },
				{ color: "up", d: "M175 29 C190 28 194 40 205 40" },
				{ color: "down", d: "M205 40 C214 40 220 47 233 47" },
				{ color: "down", d: "M233 47 C248 47 251 40 261 40" },
				{ color: "up", d: "M261 40 C276 40 281 24 300 18" }
			],
			[
				{ color: "down", d: "M12 40 C20 40 24 49 36 49 S46 47 54 48" },
				{ color: "down", d: "M54 48 C64 48 66 40 76 40" },
				{ color: "up", d: "M76 40 C89 40 93 27 106 26 S120 29 130 27" },
				{ color: "up", d: "M130 27 C143 25 150 17 163 18 S178 22 188 20" },
				{ color: "up", d: "M188 20 C200 19 203 32 215 33 S229 29 237 30" },
				{ color: "up", d: "M237 30 C253 29 260 14 275 15 S291 19 300 14" }
			],
			[
				{ color: "up", d: "M12 40 C23 40 28 25 42 23 S56 24 64 25" },
				{ color: "up", d: "M64 25 C78 26 82 18 98 19 S106 23 112 24" },
				{ color: "up", d: "M112 24 C126 26 132 39 142 40" },
				{ color: "down", d: "M142 40 C150 40 154 49 164 49" },
				{ color: "down", d: "M164 49 C176 49 178 40 188 40" },
				{ color: "up", d: "M188 40 C205 40 208 22 225 21 S241 24 251 23" },
				{ color: "up", d: "M251 23 C267 21 277 16 288 17 S296 18 300 15" }
			],
			[
				{ color: "down", d: "M12 40 C22 40 27 54 40 54 S51 49 60 49" },
				{ color: "down", d: "M60 49 C72 49 75 54 88 53 S101 48 110 48" },
				{ color: "down", d: "M110 48 C124 48 128 40 140 40" },
				{ color: "up", d: "M140 40 C153 40 156 23 170 22 S185 26 194 27" },
				{ color: "up", d: "M194 27 C207 28 210 35 222 34 S237 29 246 28" },
				{ color: "up", d: "M246 28 C261 27 267 17 281 17 S293 19 300 14" }
			],
			[
				{ color: "up", d: "M12 40 C22 40 30 31 43 29 S56 27 66 28" },
				{ color: "up", d: "M66 28 C78 25 80 17 95 18 S108 22 116 23" },
				{ color: "up", d: "M116 23 C130 25 132 35 146 35 S158 32 166 32" },
				{ color: "up", d: "M166 32 C180 32 184 18 198 17 S211 21 220 21" },
				{ color: "up", d: "M220 21 C233 20 238 33 251 34 S265 30 273 29" },
				{ color: "up", d: "M273 29 C285 28 287 18 300 13" }
			],
			[
				{ color: "down", d: "M12 40 C25 41 31 53 44 53 S59 47 68 40" },
				{ color: "up", d: "M68 40 C79 40 84 27 97 25 S111 29 122 32" },
				{ color: "up", d: "M122 32 C135 34 139 18 153 18 S169 23 180 40" },
				{ color: "down", d: "M180 40 C190 40 194 46 205 46 S217 43 226 42" },
				{ color: "down", d: "M226 42 C230 42 231 40 235 40" },
				{ color: "up", d: "M235 40 C250 40 254 22 270 21 S288 17 300 15" }
			]
		];
		var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
		var pathOrder = [];
		var lastPathIndex = -1;
		var animationFrame = 0;
		var clearTimer = 0;

		function shuffleFlowPaths() {
			pathOrder = flowPaths.map(function (_, index) { return index; });
			for (var i = pathOrder.length - 1; i > 0; i -= 1) {
				var swapIndex = Math.floor(Math.random() * (i + 1));
				var currentIndex = pathOrder[i];
				pathOrder[i] = pathOrder[swapIndex];
				pathOrder[swapIndex] = currentIndex;
			}

			if (pathOrder[0] === lastPathIndex) {
				var differentPathIndex = 1 + Math.floor(Math.random() * (pathOrder.length - 1));
				var firstPathIndex = pathOrder[0];
				pathOrder[0] = pathOrder[differentPathIndex];
				pathOrder[differentPathIndex] = firstPathIndex;
			}
		}

		function applyFlowPath(pathIndex, showCompletePath) {
			var segmentLengths = [];
			var activeSegments = [];
			var totalLength = 0;
			var path = flowPaths[pathIndex];

			flowSegments.forEach(function (segment, index) {
				var pathSegment = path[index];
				if (!pathSegment) {
					segment.style.display = "none";
					return;
				}

				segment.style.display = "";
				segment.classList.toggle("flow-mark-up", pathSegment.color === "up");
				segment.classList.toggle("flow-mark-down", pathSegment.color === "down");
				segment.setAttribute("d", pathSegment.d);
				var length = segment.getTotalLength();
				activeSegments.push(segment);
				segmentLengths.push(length);
				totalLength += length;
				segment.style.strokeDashoffset = showCompletePath ? "0" : "1";
				segment.style.opacity = showCompletePath ? "1" : "0";
			});

			var startPoint = activeSegments[0].getPointAtLength(0);
			flowDot.setAttribute("cx", String(startPoint.x));
			flowDot.setAttribute("cy", String(startPoint.y));
			flowDot.style.opacity = showCompletePath ? "0" : "1";
			return { segments: activeSegments, lengths: segmentLengths, total: totalLength };
		}

		function setFlowPosition(distance, segments, lengths) {
			var remainingDistance = distance;
			var activeSegment = lengths.length - 1;

			for (var i = 0; i < lengths.length; i += 1) {
				if (remainingDistance <= lengths[i] || i === lengths.length - 1) {
					activeSegment = i;
					break;
				}
				remainingDistance -= lengths[i];
			}

			var progress = Math.min(remainingDistance / lengths[activeSegment], 1);
			segments.forEach(function (segment, index) {
				if (index < activeSegment) {
					segment.style.strokeDashoffset = "0";
					segment.style.opacity = "1";
				} else if (index === activeSegment) {
					segment.style.strokeDashoffset = String(1 - progress);
					segment.style.opacity = "1";
				} else {
					segment.style.strokeDashoffset = "1";
					segment.style.opacity = "0";
				}
			});

			var point = segments[activeSegment].getPointAtLength(remainingDistance);
			flowDot.setAttribute("cx", String(point.x));
			flowDot.setAttribute("cy", String(point.y));
		}

		function nextFlowPath() {
			if (!pathOrder.length) {
				shuffleFlowPaths();
			}
			lastPathIndex = pathOrder.shift();
			return lastPathIndex;
		}

		function stopFlowAnimation() {
			window.cancelAnimationFrame(animationFrame);
			window.clearTimeout(clearTimer);
		}

		function runFlowAnimation() {
			var pathIndex = nextFlowPath();
			var pathMetrics = applyFlowPath(pathIndex, false);
			var startedAt = null;
			var duration = 9000;

			function drawFrame(timestamp) {
				if (startedAt === null) {
					startedAt = timestamp;
				}

				var progress = Math.min((timestamp - startedAt) / duration, 1);
				setFlowPosition(progress * pathMetrics.total, pathMetrics.segments, pathMetrics.lengths);

				if (progress < 1) {
					animationFrame = window.requestAnimationFrame(drawFrame);
					return;
				}

				clearTimer = window.setTimeout(function () {
					flowSegments.forEach(function (segment) {
						segment.style.strokeDashoffset = "1";
						segment.style.opacity = "0";
					});
					flowDot.style.opacity = "0";
					clearTimer = window.setTimeout(runFlowAnimation, 450);
				}, 500);
			}

			animationFrame = window.requestAnimationFrame(drawFrame);
		}

		function updateFlowMotion() {
			stopFlowAnimation();
			if (reducedMotion.matches) {
				applyFlowPath(nextFlowPath(), true);
			} else {
				runFlowAnimation();
			}
		}

		reducedMotion.addEventListener("change", updateFlowMotion);
		updateFlowMotion();
	}
})();
