"use strict";

// Show the real video poster until the visitor starts playback. Native controls
// then handle audio, seeking, and fullscreen; without JS they remain available.
const showcaseVideo = document.querySelector("#audliseg-video");
const videoPlayButton = document.querySelector("#play-video");
const videoPlayStatus = document.querySelector("#video-play-status");
videoPlayButton.hidden = false;
videoPlayButton.addEventListener("click", async () => {
  videoPlayButton.hidden = true;
  videoPlayStatus.hidden = true;
  try {
    await showcaseVideo.play();
  } catch {
    videoPlayButton.hidden = false;
    videoPlayStatus.textContent = "Playback could not start. Please try again.";
    videoPlayStatus.hidden = false;
  }
});

// Resource status and citation content intentionally remain empty until release.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
function closeMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".site-header")) closeMenu();
});

const descriptions = [
  "One recording leaves an ambiguous source estimate. Choose another position to see how acquired evidence changes the selected mask.",
  "Audio from a second position changes the source estimate. The selected mask now covers the microwave rather than the initial distractor.",
  "The third recording adds spatial evidence from a new pose. The source belief is refined while the original point cloud stays fixed.",
  "A fourth listening position contributes another acoustic observation. The star marks the current listener; circles preserve the pose history.",
  "After five listening positions, the selected mask more closely matches the microwave. The improvement comes from additional acoustic evidence."
];
const progressiveImage = document.querySelector("#progressive-image");
document.querySelectorAll("[data-position]").forEach(button => {
  button.addEventListener("click", () => {
    const position = Number(button.dataset.position);
    document.querySelectorAll("[data-position]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    progressiveImage.src = `assets/images/progressive-position-${position}.webp`;
    progressiveImage.alt = `ActListen microwave source segmentation after ${position} listening ${position === 1 ? "position" : "positions"}. Orange-red points show the selected mask; a star marks the current listener.`;
    document.querySelector("#position-badge").textContent = `Position ${position} / 5`;
    document.querySelector("#position-description").textContent = descriptions[position - 1];
  });
});
// Fetch the remaining small panels only when a visitor explores the sequence.
document.querySelector(".position-selector").addEventListener("pointerenter", () => {
  for (let position = 2; position <= 5; position++) {
    const preload = new Image();
    preload.src = `assets/images/progressive-position-${position}.webp`;
  }
}, { once: true });

const gallery = {
  indoor: {
    label: "Explore indoor results",
    views: {
      overview: {
        label: "Main-paper overview", image: "indoor-qualitative.webp", width: 2400, height: 682,
        alt: "Main-paper indoor results: doors, speakers, and toilets, a five-position microwave sequence, and distractor-setting analysis.",
        caption: "The main-paper overview spans object categories, progressive listening positions, and distractor settings. Orange-red points highlight the source masks in these panels."
      },
      categories: {
        label: "All 16 object categories", image: "indoor-classes.webp", width: 2400, height: 2171,
        alt: "Selected ground-truth and predicted source masks for all sixteen indoor categories, with each example’s distance tier, distractor setting, and mask IoU.",
        caption: "Selected examples across all 16 indoor categories. IoU labels describe individual examples, rather than class-average performance. The original color legend distinguishes ground truth, correct predictions, false positives, and missed points."
      },
      distance: {
        label: "Source–receiver distance", image: "indoor-distance.webp", width: 2400, height: 1859,
        alt: "Ground-truth and ActListen masks for selected indoor near-, mid-, and far-field observations, with object classes, distractor settings, and individual IoU values.",
        caption: "Selected indoor examples across near-, mid-, and far-field tiers. Ground-truth and predicted masks are shown with object categories, distractor settings, and per-example IoU; these are not tier-average scores."
      },
      ambiguity: {
        label: "Distractor settings", image: "indoor-ambiguity.webp", width: 2400, height: 1859,
        alt: "Selected indoor segmentation examples for S1 with no distractor, S2 with other-category distractors, and S3 including a same-category distractor.",
        caption: "Selected examples across S1, S2, and S3 instance-ambiguity settings, including silent same-category distractors. Each observation contains one active source; the examples do not represent simultaneous sound-source separation."
      }
    }
  },
  outdoor: {
    label: "Explore outdoor results",
    views: {
      distance: {
        label: "Source–receiver distance", image: "outdoor-qualitative.webp", width: 2000, height: 1447,
        alt: "Ground-truth and predicted outdoor vehicle source masks across near-, mid-, and far-field observations, with individual IoU values and the correct/false-positive/missed-target color legend.",
        caption: "Selected outdoor vehicle examples across near-, mid-, and far-field tiers, shown as ground truth and ActListen predictions. Distances and IoU values describe the individual examples."
      },
      classes: {
        label: "Vehicle categories", image: "outdoor-classes.webp", width: 2400, height: 573,
        alt: "Ground-truth and predicted masks for car, moving-car, other-vehicle, and truck labels associated with engine sounds.",
        caption: "Selected engine-sound examples across car, moving-car, other-vehicle, and truck labels. Moving-car is a SemanticKITTI category label; the current acoustic evaluation still assumes a static scene and source."
      }
    }
  },
  comparison: {
    label: "Explore comparison protocols",
    views: {
      overview: {
        label: "Main-paper comparisons", image: "baseline-comparison.webp", width: 2400, height: 2266,
        alt: "Main-paper comparisons: an ActListen acoustic adaptation and EchoSegnet on a separate RGB–audio 3D Gaussian task, plus SNAP and single-view ActListen on audio-prompted LiDAR segmentation.",
        caption: "Two separate protocols: EchoSegnet and an ActListen adaptation share RGB–audio inputs and 3D Gaussian reconstruction; SNAP and single-view ActListen are compared on audio-prompted LiDAR segmentation. The RGB adaptation is separate from the main LiDAR-only pipeline."
      },
      snap: {
        label: "SNAP · LiDAR grounding", image: "snap-comparison.webp", width: 2400, height: 2005,
        alt: "Six selected indoor ground-truth, SNAP, and ActListen source masks, with per-example mask IoU for each method.",
        caption: "Additional comparisons with SNAP on AudLiSeg-Indoor. Each selected example shows the ground truth, both methods’ predictions, and their mask IoU values. These illustrate instance grounding under the paper’s category-prompt comparison protocol."
      },
      echosegnet: {
        label: "EchoSegnet · RGB–audio adaptation", image: "echosegnet-comparison.webp", width: 2400, height: 1402,
        alt: "Four held-out 3DAVS-S34-O7 ground-truth masks compared with EchoSegnet and an ActListen acoustic-feature adaptation, both using RGB–audio inputs and the same reconstruction components.",
        caption: "A separate cross-task experiment on 3DAVS-S34-O7: both methods use identical RGB–audio inputs and 3D reconstruction components. These examples evaluate an acoustic-feature adaptation and are not results from the main no-RGB LiDAR pipeline."
      }
    }
  }
};

function showPaperFigure(selected, imageId, zoomId, captionId) {
  const img = document.querySelector(imageId);
  img.src = `assets/images/${selected.image}`;
  img.alt = selected.alt;
  img.width = selected.width;
  img.height = selected.height;
  const zoom = document.querySelector(zoomId);
  zoom.dataset.zoom = img.getAttribute("src");
  zoom.dataset.caption = selected.caption;
  document.querySelector(captionId).textContent = selected.caption;
}

const qualitativeView = document.querySelector("#qualitative-view");
let galleryGroup = "indoor";
const rememberedGalleryViews = {};
function renderGalleryGroup(groupKey) {
  galleryGroup = groupKey;
  const group = gallery[groupKey];
  document.querySelectorAll("[data-gallery]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.gallery === groupKey));
  });
  document.querySelector('label[for="qualitative-view"]').textContent = group.label;
  qualitativeView.replaceChildren(...Object.entries(group.views).map(([key, view]) => new Option(view.label, key)));
  qualitativeView.value = rememberedGalleryViews[groupKey] || Object.keys(group.views)[0];
  showPaperFigure(group.views[qualitativeView.value], "#gallery-image", "#gallery-zoom", "#gallery-caption");
}
document.querySelectorAll("[data-gallery]").forEach(button => button.addEventListener("click", () => renderGalleryGroup(button.dataset.gallery)));
qualitativeView.addEventListener("change", () => {
  rememberedGalleryViews[galleryGroup] = qualitativeView.value;
  showPaperFigure(gallery[galleryGroup].views[qualitativeView.value], "#gallery-image", "#gallery-zoom", "#gallery-caption");
});
renderGalleryGroup("indoor");

const datasetFigures = {
  distance: {
    image: "distance-distributions.webp", width: 2400, height: 1144,
    alt: "Histograms of source–receiver distances for all 4800 indoor and 1700 outdoor observations, with distance-tier boundaries and observation counts.",
    caption: "Source–receiver distance distributions over the complete indoor and outdoor datasets. Dashed boundaries define the three distance tiers; annotations report observation counts. These are dataset-composition statistics, not test-only results."
  },
  layout: {
    image: "source-layout.webp", width: 2400, height: 1358,
    alt: "Receiver-centered indoor and outdoor source locations, colored by distance tier. Axes show lateral and forward displacement in metres, and a triangle marks the reference receiver.",
    caption: "Receiver-centered source locations across all AudLiSeg observations. Colors identify distance tiers; the triangle marks the reference receiver. These describe source distributions rather than robot trajectories."
  },
  distractors: {
    image: "distractor-settings.webp", width: 2400, height: 1218,
    alt: "Diagrams of indoor ambiguity settings S1, S2, and S3: an active sound source, silent sound-capable distractors, and the receiver, with each setting’s observation count.",
    caption: "S1 has no sound-capable distractor; S2 contains silent distractors from other categories; S3 includes a silent same-category instance. Each observation has exactly one active source. Counts describe all indoor observations."
  },
  categories: {
    image: "category-distribution.webp", width: 2400, height: 1901,
    alt: "Observation counts across sixteen indoor source categories. Each category has 300 observations, divided into near-, mid-, and far-field tiers.",
    caption: "AudLiSeg-Indoor contains 300 observations for each of its 16 source categories. Stacked colors show the distance-tier composition. This is a dataset distribution, not model accuracy."
  },
  points: {
    image: "target-points.webp", width: 2400, height: 1389,
    alt: "Target-instance LiDAR point counts versus source–receiver distance in indoor and outdoor datasets, with logarithmic count axes and black binned-median curves.",
    caption: "Target-instance point counts versus source–receiver distance over the full dataset. The vertical axes are logarithmic, and black curves show binned medians. This characterizes observed geometry rather than segmentation accuracy."
  }
};
const datasetFigureView = document.querySelector("#dataset-figure-view");
datasetFigureView.addEventListener("change", () => {
  showPaperFigure(datasetFigures[datasetFigureView.value], "#dataset-evidence-image", "#dataset-evidence-zoom", "#dataset-evidence-caption");
});
showPaperFigure(datasetFigures.distance, "#dataset-evidence-image", "#dataset-evidence-zoom", "#dataset-evidence-caption");

const figureDialog = document.querySelector("#figure-dialog");
let dialogTrigger;
document.querySelectorAll("[data-zoom]").forEach(button => {
  button.addEventListener("click", () => {
    dialogTrigger = button;
    const img = document.querySelector("#dialog-image");
    img.src = button.dataset.zoom;
    img.alt = button.querySelector("img").alt;
    document.querySelector("#dialog-caption").textContent = button.dataset.caption;
    figureDialog.showModal();
    document.body.classList.add("dialog-open");
  });
});
document.querySelector("#close-dialog").addEventListener("click", () => figureDialog.close());
figureDialog.addEventListener("click", event => {
  if (event.target === figureDialog) {
    const rect = figureDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) figureDialog.close();
  }
});
figureDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  dialogTrigger?.focus({ preventScroll: true });
});

const citation = document.querySelector("#bibtex");
const copyButton = document.querySelector("#copy-citation");
if (citation.textContent.trim()) {
  citation.closest("pre").hidden = false;
  document.querySelector("#citation-placeholder").hidden = true;
  copyButton.disabled = false;
}
copyButton.addEventListener("click", async () => {
  if (!citation.textContent.trim()) return;
  const label = copyButton.querySelector("span");
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(citation.textContent.trim());
    label.textContent = "Copied";
    status.textContent = "BibTeX copied to clipboard.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = "Text selected";
    status.textContent = "Automatic copying is unavailable. The citation is selected; use your device’s copy command.";
  }
  setTimeout(() => { label.textContent = "Copy BibTeX"; }, 2500);
});

// All numbers are reported manuscript results. The raw table remains in HTML
// as a readable fallback if JavaScript or the JSON request is unavailable.
const metricInfo = {
  miou: { label: "Mask mIoU", short: "mIoU", title: "Segmentation across listening budgets", unit: "%", step: 2 },
  f1: { label: "F1 score", short: "F1 score", title: "F1 across listening budgets", unit: "%", step: 2 },
  source_accuracy: { label: "Source accuracy", short: "source accuracy", title: "Source identification across listening budgets", unit: "%", step: 2 },
  travel_m: { label: "Cumulative travel", short: "travel", title: "Distance traveled across listening budgets", unit: "m", step: 2 }
};
const tierInfo = { overall: "Overall · equal-tier mean", near: "Near-field · ≤ 3 m", mid: "Mid-field · 3–5 m", far: "Far-field · > 5 m" };
const methodStyles = {
  "ActListen": { color: "#6952d9", dash: "", shape: "circle" },
  "Prior-Forecast": { color: "#3e9a93", dash: "6 4", shape: "square" },
  "DirectValue": { color: "#ce934b", dash: "3 4", shape: "diamond" },
  "Analytical Planner": { color: "#7c8da9", dash: "9 4", shape: "triangle" },
  "Random Pose": { color: "#b598ac", dash: "3 5", shape: "circle" }
};
const svgNS = "http://www.w3.org/2000/svg";
function svgElement(tag, attributes = {}, content) {
  const node = document.createElementNS(svgNS, tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
  if (content !== undefined) node.textContent = content;
  return node;
}
function appendMarker(svg, style, x, y, radius, label) {
  const attrs = { fill: "#fff", stroke: style.color, "stroke-width": 2, tabindex: 0, role: "img", "aria-label": label, class: "chart-point" };
  let point;
  if (style.shape === "square") point = svgElement("rect", { ...attrs, x: x-radius, y: y-radius, width: radius*2, height: radius*2 });
  else if (style.shape === "diamond") point = svgElement("path", { ...attrs, d: `M${x} ${y-radius-1}l${radius+1} ${radius+1}l-${radius+1} ${radius+1}l-${radius+1}-${radius+1}z` });
  else if (style.shape === "triangle") point = svgElement("path", { ...attrs, d: `M${x} ${y-radius-1}l${radius+1} ${radius*2+2}h-${radius*2+2}z` });
  else point = svgElement("circle", { ...attrs, cx: x, cy: y, r: radius });
  point.append(svgElement("title", {}, label));
  svg.append(point);
}
function renderResults(data) {
  const tier = document.querySelector("#result-tier").value;
  const metric = document.querySelector("#result-metric").value;
  const info = metricInfo[metric];
  const methods = Object.keys(methodStyles);
  const width = 700, height = 330;
  const margin = { top: 30, right: 30, bottom: 58, left: 51 };
  const values = methods.flatMap(method => data.indoor[method][tier][metric]);
  const low = metric === "travel_m" ? 0 : Math.floor((Math.min(...values) - 1) / info.step) * info.step;
  const high = Math.ceil((Math.max(...values) + (metric === "travel_m" ? 1 : .8)) / info.step) * info.step;
  const x = index => margin.left + index * (width - margin.left - margin.right) / 3;
  const y = value => margin.top + (high-value) / (high-low) * (height-margin.top-margin.bottom);
  const svg = svgElement("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-labelledby": "plot-title plot-description" });
  svg.append(svgElement("title", { id: "plot-title" }, `${info.label}: ${tierInfo[tier]}`));
  svg.append(svgElement("desc", { id: "plot-description" }, `Reported ${info.label} for five listening strategies at two, three, four, and five listening positions. Exact values are in the expandable table below. ${metric === "travel_m" ? "Lower" : "Higher"} is better.`));
  const ticks = Math.min(6, Math.round((high-low)/info.step));
  for (let i = 0; i <= ticks; i++) {
    const value = low + (high-low)*i/ticks;
    const tickY = y(value);
    svg.append(svgElement("line", { x1: margin.left, y1: tickY, x2: width-margin.right, y2: tickY, stroke: "#e9e5ef", "stroke-width": 1, "stroke-dasharray": "3 4" }));
    svg.append(svgElement("text", { x: margin.left-12, y: tickY+4, "text-anchor": "end" }, Number.isInteger(value) ? value : value.toFixed(1)));
  }
  svg.append(svgElement("text", { x: margin.left, y: 14, class: "chart-axis-label" }, `${info.label} (${info.unit})`));
  data.listening_positions.forEach((position, index) => {
    svg.append(svgElement("text", { x: x(index), y: height-34, "text-anchor": "middle" }, position));
  });
  svg.append(svgElement("text", { x: (width+margin.left-margin.right)/2, y: height-7, "text-anchor": "middle", class: "chart-axis-label" }, "Number of listening positions"));
  // Draw the proposed method last so its points stay visible at crossings.
  [...methods].reverse().forEach(method => {
    const series = data.indoor[method][tier][metric];
    const style = methodStyles[method];
    svg.append(svgElement("polyline", { points: series.map((value,index) => `${x(index)},${y(value)}`).join(" "), fill: "none", stroke: style.color, "stroke-width": method === "ActListen" ? 3 : 2, "stroke-dasharray": style.dash, "stroke-linejoin": "round" }));
    series.forEach((value,index) => appendMarker(svg, style, x(index), y(value), method === "ActListen" ? 4.5 : 3.5, `${method}, ${data.listening_positions[index]} positions: ${value.toFixed(2)} ${info.unit}`));
  });
  document.querySelector("#results-chart").replaceChildren(svg);
  document.querySelector("#chart-heading").textContent = info.title;
  document.querySelector("#chart-direction").textContent = metric === "travel_m" ? "Lower is better" : "Higher is better";
  const legend = document.querySelector("#chart-legend");
  legend.replaceChildren();
  methods.forEach(method => {
    const item = document.createElement("span"); item.className = "legend-item";
    const line = document.createElement("i"); line.className = "legend-line"; line.style.borderColor = methodStyles[method].color;
    if (method !== "ActListen") line.style.borderTopStyle = "dashed";
    item.append(line, document.createTextNode(method)); legend.append(item);
  });
  const ours = data.indoor.ActListen[tier][metric][3];
  const random = data.indoor["Random Pose"][tier][metric][3];
  const valueNode = document.querySelector("#result-value");
  const unit = document.createElement("span"); unit.textContent = info.unit;
  valueNode.replaceChildren(document.createTextNode(ours.toFixed(2)), unit);
  document.querySelector("#result-value-label").textContent = `ActListen · ${tier === "overall" ? "overall" : tier+"-field"} ${info.short}`;
  const diff = ours-random;
  document.querySelector("#result-gain").textContent = metric === "travel_m" ? `${Math.abs(diff).toFixed(2)} m ${diff < 0 ? "less" : "more"} travel` : `${diff >= 0 ? "+" : "−"}${Math.abs(diff).toFixed(2)} percentage points`;
  document.querySelector("#result-gain-note").textContent = "compared with Random Pose at the same observation budget.";
  const table = document.querySelector("#results-table");
  table.caption.textContent = `AudLiSeg-Indoor · ${tierInfo[tier]} · ${info.label} (${info.unit})`;
  const tbody = table.tBodies[0]; tbody.replaceChildren();
  const best = data.listening_positions.map((_,index) => (metric === "travel_m" ? Math.min : Math.max)(...methods.map(method => data.indoor[method][tier][metric][index])));
  methods.forEach(method => {
    const row = document.createElement("tr");
    const heading = document.createElement("th"); heading.scope = "row"; heading.textContent = method; row.append(heading);
    data.indoor[method][tier][metric].forEach((value,index) => {
      const cell = document.createElement("td");
      if (value === best[index]) { const bold = document.createElement("strong"); bold.textContent = value.toFixed(2); cell.append(bold); }
      else cell.textContent = value.toFixed(2);
      row.append(cell);
    }); tbody.append(row);
  });
}
fetch("assets/data/results.json")
  .then(response => { if (!response.ok) throw new Error("Results data unavailable"); return response.json(); })
  .then(data => {
    renderResults(data);
    document.querySelectorAll("#result-tier, #result-metric").forEach(select => select.addEventListener("change", () => renderResults(data)));
  })
  .catch(() => {
    document.querySelector("#results-chart").textContent = "The interactive chart is unavailable. The reported values are available in the table below.";
    document.querySelector(".results-details").open = true;
    document.querySelectorAll("#result-tier, #result-metric").forEach(select => { select.disabled = true; });
  });

if ("IntersectionObserver" in window) {
  const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  window.addEventListener("scroll", () => {
    if (window.scrollY < 200) navLinks.forEach(link => link.removeAttribute("aria-current"));
  }, { passive: true });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-15% 0px -60% 0px" });
  navLinks.forEach(link => { const target = document.querySelector(link.hash); if (target) observer.observe(target); });
}
