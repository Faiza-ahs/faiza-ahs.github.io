/* ==================================================================
   PUBLICATIONS — edit this list only. The page builds itself from it.

   Each entry looks like this:
   {
     year: 2025,
     status: "",            // "" for published, or "preprint", "submitted", "in preparation"
     authors: "F. Ahsan, M. Swart",   // your name ("F. Ahsan") is made bold automatically
     title: "Title of the paper",     // simple HTML is allowed, e.g. <sub>2</sub> or <sup>IV</sup>
     journal: "J. Inorg. Biochem.",
     note: "",              // optional short note, e.g. "Special issue"
     doi: "10.xxxx/xxxxx",  // leave "" if none
     pdf: ""                // optional link to a PDF, e.g. "papers/ahsan2025.pdf"
   },

   Order does not matter: entries are sorted newest first and grouped by year.
   Entries with a status (preprint, in preparation …) are listed first.
   ================================================================== */

const PUBLICATIONS = [

  // TODO: replace with the real working title and author list before going live.
  {
    year: 2027,
    status: "in preparation",
    authors: "F. Ahsan, G. Li Manni, et al.",
    title: "Multireference study of C–H activation by an iron(IV)-oxo complex (working title)",
    journal: "",
    note: "",
    doi: "",
    pdf: ""
  },

  {
    year: 2025,
    status: "",
    authors: "F. Ahsan, M. Mursaleem, J. E. M. N. Klein, M. Swart",
    title: "Characterization of σ and π reaction channels in hydrogen atom transfer reactions",
    journal: "J. Inorg. Biochem.",
    note: "Special issue",
    doi: "10.1016/j.jinorgbio.2025.112989",
    pdf: ""
  },
  {
    year: 2025,
    status: "",
    authors: "F. Ahsan, S. Sarfaraz, K. Ayub",
    title: "Unveiling the role of superalkali dopants in augmented nonlinear optical response of C<sub>13</sub>H<sub>10</sub>F<sub>12</sub> Janus molecule – A DFT study",
    journal: "Mater. Sci. Semicond. Process.",
    note: "",
    doi: "10.1016/j.mssp.2024.108995",
    pdf: ""
  },
  {
    year: 2024,
    status: "",
    authors: "B. Chandra, F. Ahsan, Y. Sheng, M. Swart, L. Que Jr.",
    title: "A tale of two topological isomers: Uptuning [Fe<sup>IV</sup>(O)(Me<sub>4</sub>cyclam)]<sup>2+</sup> for olefin epoxidation",
    journal: "Proc. Natl. Acad. Sci. U.S.A.",
    note: "121, e2319799121",
    doi: "10.1073/pnas.2319799121",
    pdf: ""
  },
  {
    year: 2023,
    status: "",
    authors: "R. Kumar, F. Ahsan, A. Awasthi, M. Swart, A. Draksharapu",
    title: "Generation of Ru(III)-hypochlorite with resemblance to the heme-dependent haloperoxidase enzyme",
    journal: "Dalton Trans.",
    note: "",
    doi: "10.1039/D3DT02028B",
    pdf: ""
  },
  {
    year: 2023,
    status: "",
    authors: "I. Ejaz, F. Ahsan, M. Asif, K. Ayub",
    title: "Polaronic state of conducting oligomer as a new approach to design nonlinear optical materials: A case study of oligofurans",
    journal: "Spectrochim. Acta A",
    note: "",
    doi: "10.1016/j.saa.2023.123288",
    pdf: ""
  },
  {
    year: 2023,
    status: "",
    authors: "F. Ahsan, K. Ayub",
    title: "Transition metalides based on facially polarized all-<i>cis</i>-1,2,3,4,5,6-hexafluorocyclohexane – a new class of high performance second order nonlinear optical materials",
    journal: "Phys. Chem. Chem. Phys.",
    note: "",
    doi: "10.1039/D2CP04842F",
    pdf: ""
  },
  {
    year: 2022,
    status: "",
    authors: "M. Munir§, F. Ahsan§, M. Yar, K. Ayub",
    title: "Theoretical investigation of double-cubed polycationic cluster (Sb<sub>7</sub>Se<sub>8</sub>Cl<sub>2</sub>)<sup>3+</sup> for the storage of helium and neon",
    journal: "Mater. Sci. Semicond. Process.",
    note: "§ Equal contribution",
    doi: "10.1016/j.mssp.2022.106756",
    pdf: ""
  },
  {
    year: 2022,
    status: "",
    authors: "F. Ahsan, M. Yar, A. Gulzar, K. Ayub",
    title: "Therapeutic potential of C<sub>2</sub>N as targeted drug delivery system for fluorouracil and nitrosourea to treat cancer: A theoretical study",
    journal: "J. Nanostructure Chem.",
    note: "",
    doi: "10.1007/s40097-022-00474-5",
    pdf: ""
  },
  {
    year: 2021,
    status: "",
    authors: "M. Munir, M. Yar, F. Ahsan, K. Ayub",
    title: "Unprecedented saturation limit achieved by inorganic polycationic cluster (Sb<sub>7</sub>Te<sub>8</sub>)<sup>5+</sup> for light noble gases (He &amp; Ne)",
    journal: "J. Mol. Graph. Model.",
    note: "",
    doi: "10.1016/j.jmgm.2021.107910",
    pdf: ""
  },
  {
    year: 2021,
    status: "",
    authors: "M. Yar, F. Ahsan, A. Gulzar, K. Ayub",
    title: "Adsorption and sensor applications of C<sub>2</sub>N surface for G-series and mustard series chemical warfare agents",
    journal: "Microporous Mesoporous Mater.",
    note: "",
    doi: "10.1016/j.micromeso.2021.110984",
    pdf: ""
  }

];


/* ------------------------------------------------------------------
   Rendering — you should not need to edit below this line.
   ------------------------------------------------------------------ */
(function () {
  var target = document.getElementById("publication-list");
  if (!target) return;

  var ME = "F. Ahsan";

  function link(href, label) {
    return '<a href="' + href + '">' + label + "</a>";
  }

  function item(p) {
    var authors = p.authors.split(ME).join("<strong>" + ME + "</strong>");
    var status = p.status ? '<span class="status">' + p.status + "</span>" : "";
    var venue = [];
    if (p.journal) venue.push("<i>" + p.journal + "</i>" + (p.status ? "" : " " + p.year));
    if (p.note) venue.push(p.note);
    var links = [];
    if (p.doi) links.push(link("https://doi.org/" + p.doi, "DOI"));
    if (p.pdf) links.push(link(p.pdf, "PDF"));
    return (
      "<li>" +
      '<span class="title">' + p.title + status + "</span>" +
      '<span class="authors">' + authors + "</span>" +
      (venue.length ? '<span class="venue">' + venue.join(". ") + "</span>" : "") +
      (links.length ? '<span class="pub-links">' + links.join("") + "</span>" : "") +
      "</li>"
    );
  }

  var unpublished = PUBLICATIONS.filter(function (p) { return p.status; });
  var published = PUBLICATIONS.filter(function (p) { return !p.status; })
    .sort(function (a, b) { return b.year - a.year; });

  var html = "";
  if (unpublished.length) {
    html += '<h3 class="pub-year">In preparation and submitted</h3><ul class="pubs">' +
      unpublished.map(item).join("") + "</ul>";
  }
  var years = [];
  published.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
  years.forEach(function (y) {
    html += '<h3 class="pub-year">' + y + '</h3><ul class="pubs">' +
      published.filter(function (p) { return p.year === y; }).map(item).join("") + "</ul>";
  });

  target.innerHTML = html;
})();
