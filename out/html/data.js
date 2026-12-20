const colourList = [
  {
    word: "KPD",
    style: "color: var(--kpd_color); font-weight: bold;",
  },

  {
    word: "USPD",
    style: "color: var(--uspd_color); font-weight: bold",
  },

  {
    word: "SAPD",
    style: "color: var(--sapd_color); font-weight: bold",
  },

  {
    word: "SPD",
    style: "color: var(--spd_color); font-weight: bold",
  },

  {
    word: "MSPD",
    style: "color: var(--spd_color); font-weight: bold",
  },

  {
    word: "Others",
    style: "color: #909090; font-weight: bold",
  },

  {
    word: "PP",
    style: "color: #D49797; font-weight: bold",
  },

  {
    word: "DHP",
    style: "color: #333FFF; font-weight: bold",
  },

  {
    word: "ELP",
    style: "color: #000; font-weight: bold",
  },

  {
    word: "BB",
    style: "color: #008B45; font-weight: bold",
  },

  {
    word: "DP",
    style: "color: #CE1126; font-weight: bold",
  },

  {
    word: "FVP",
    style: "color: var(--ddp_color); font-weight: bold",
  },

  {
    word: "DDP",
    style: "color: var(--ddp_color); font-weight: bold",
  },

  {
    word: "Z",
    style: "color: var(--z_color); font-weight: bold",
  },

  {
    word: "BVP",
    style: "color: var(--bvp_color); font-weight: bold",
  },

  {
    word: "NLP",
    style: "color: var(--dvp_color); font-weight: bold",
  },

  {
    word: "DVP",
    style: "color: var(--dvp_color); font-weight: bold",
  },

  {
    word: "DRP",
    style: "color: #00C0ff; font-weight: bold",
  },

  {
    word: "FKP",
    style: "color: #00C0ff; font-weight: bold",
  },

  {
    word: "DKP",
    style: "color: var(--dnvp_color); font-weight: bold",
  },

  {
    word: "DvP",
    style: "color: #8B5A2B; font-weight: bold",
  },

  {
    word: "DSP",
    style: "color: #8B5A2B; font-weight: bold",
  },

  {
    word: "NSDAP",
    style: "color: var(--nsdap_color); font-weight: bold",
  },

  {
    word: "Spartacus Group",
    style: "color: var(--kpd_color); font-weight: bold",
  },

  {
    word: "Spartacus League",
    style: "color: var(--kpd_color); font-weight: bold",
  },

  {
    word: "Imperial",
    style: "color: #000; font-weight: bold",
  },

  {
    word: "RFB",
    style: "color: var(--kpd_color); font-weight: bold",
  },
];

/*
const partyData = [
  {
    id: "",
    legend: "",
    name: "",
    seats: "",
  },
]
*/

const tooltipList = [
  {
    searchString: "KPD",
    tooltipColor: "#700000",
    explanationText:
      "<img src=img/logos/kpd_logo.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> Communist Party of Germany </br></br> <span class=emphasis>Kommunistische Partei Deutschlands</span>",
  },

  {
    searchString: "USPD",
    tooltipColor: "#b90903",
    explanationText:
      "<img src=img/logos/uspd_logo.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> Independent Social Democratic Party of Germany Deutschlands </br></br> <span class=emphasis>Unabhängige Sozialdemokratische Partei Deutschlands</span>",
  },

  {
    searchString: "SAPD",
    tooltipColor: "#C40000",
    explanationText:
      "<img src=img/logos/SAPD_logo.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> Socialist Workers' Party of Germany </br></br> <span class=emphasis>Sozialistische Arbeiterpartei Deutschlands</span>",
  },

  {
    searchString: "SPD",
    tooltipColor: "#E3000F",
    explanationText:
      "<img src=img/logos/SPD_logo_2.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#E3000F;>Social Democratic Party of Germany</span> <span class=emphasis>Sozialdemokratische Partei Deutschlands</span>",
  },

  {
    searchString: "MSPD",
    tooltipColor: "#E3000F",
    explanationText:
      "<img src=img/logos/SPD_logo_2.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> Majority Social Democratic Party of Germany </br></br> <span class=emphasis>Mehrheitssozialdemokratische Partei Deutschlands</span>",
  },

  {
    searchString: "DHP",
    tooltipColor: "#333FFF",
    explanationText:
      " German-Hanoverian Party </br></br> Deutsch-Hannoversche Partei",
  },

  {
    searchString: "ELP",
    tooltipColor: "#000",
    explanationText:
      " Alsace-Lorraine Party </br></br> Elsass-Lothringen Partei",
  },

  {
    searchString: "BB",
    tooltipColor: "#008B45",
    explanationText:
      " Bavarian Peasants' League </br></br> Bayerischer Bauernbund",
  },

  {
    searchString: "PP",
    tooltipColor: "#D49797",
    explanationText: " Polish Party </br></br> Polenpartei",
  },

  {
    searchString: "DP",
    tooltipColor: "#CE1126",
    explanationText: " Danish Party </br></br> Dänische Partei",
  },

  {
    searchString: "Others",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "OTHER",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "FVP",
    tooltipColor: "#d4b402",
    explanationText:
      "<img src=img/logos/fvp_logo.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#d4b402;>Progressive People's Party</span> <span class=emphasis>Fortschrittliche Volkspartei</span>",
  },

  {
    searchString: "DDP",
    tooltipColor: "#d4b402",
    explanationText:
      "<img src=img/logos/weimar_flag.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#d4b402;>German Democratic Party</span> <span class=emphasis>Deutsche Demokratische Partei</span>",
  },

  {
    searchString: "Z",
    tooltipColor: "#000000",
    explanationText:
      "<img src=img/logos/z_flag.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#000;>German Centre Party</span> <span class=emphasis>Deutsche Zentrumspartei</span>",
  },

  {
    searchString: "BVP",
    tooltipColor: "#69A2BE",
    explanationText:
      "<img src=img/logos/bvp_logo.jpeg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#69A2BE;>Bavarian People's Party</span> <span class=emphasis>Bayerische Volkspartei</span>",
  },

  {
    searchString: "NLP",
    tooltipColor: "#98C22C",
    explanationText:
      "<img src=img/logos/nlp_logo.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#98C22C;>National Liberal Party</span> <span class=emphasis>Nationalliberale Partei</span>",
  },

  {
    searchString: "DVP",
    tooltipColor: "#D5AC27",
    explanationText:
      "<img src=img/logos/dvp_logo.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#D5AC27;>German People's Party</span> <span class=emphasis>Deutsche Volkspartei</span>",
  },

  {
    searchString: "DRP",
    tooltipColor: "#00C0ff",
    explanationText:
      "<img src=img/logos/drp_logo.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#00C0ff;>German Reich Party (Free Conservative Party)</span> <span class=emphasis>Deutsche Reichspartei</span>",
  },

  {
    searchString: "FKP",
    tooltipColor: "#00C0ff",
    explanationText:
      "<img src=img/logos/drp_logo.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#00C0ff;>Free Conservative Party (German Reich Party)</span> <span class=emphasis>Freikonservative Partei</span>",
  },

  {
    searchString: "DKP",
    tooltipColor: "#0781E5",
    explanationText:
      "<img src=img/logos/imperial_flag.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#0781E5;>German Conservative Party</span> <span class=emphasis>Deutschkonservative Partei</span>",
  },

  {
    searchString: "DNVP",
    tooltipColor: "#3E88B3",
    explanationText:
      "<img src=img/logos/dnvp_logo.svg style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#3E88B3;>German National People's Party</span> <span class=emphasis>Deutschnationale Volkspartei</span>",
  },

  {
    searchString: "DvP",
    tooltipColor: "#8B5A2B",
    explanationText:
      "<img src=img/logos/freikorps_flag.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#8B5A2B;>German Völkisch Party</span> <span class=emphasis>Deutschvölkische Partei</span>",
  },

  {
    searchString: "DSP",
    tooltipColor: "#8B5A2B",
    explanationText:
      "<img src=img/logos/freikorps_flag.png style='border:4px solid transparent; border-radius: 8px;' class=p_icon> <span class=bold style=color:#8B5A2B;>German Völkisch Party</span> <span class=emphasis>Deutschvölkische Partei</span>",
  },

  {
    searchString: "NSDAP",
    tooltipColor: "#964B00",
    explanationText:
      " <span class=bold style=color:#964B00;>National Socialist German Workers' Party</span> Nationalsozialistische Deutsche Arbeiterpartei</span>",
  },

  {
    searchString: "RFB",
    tooltipColor: "#700000",
    explanationText:
      "<img src=img/logos/rfkb_logo.png> Roter Frontkämpferbund </br></br> Red Front Fighters' League",
  },
  
  {
    searchString: "BWEH1",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "BWEH2",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "BWEH3",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "BWEH4",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "BWEH4",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },

  {
    searchString: "BWEH5",
    tooltipColor: "#a0a0a0",
    explanationText:
      " Independents </br></br> Agrarian League, Independent Conservatives, etc.",
  },
];
