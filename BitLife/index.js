















var Module = typeof Module !== "undefined" ? Module : {};




var ENVIRONMENT_IS_WEB = !!globalThis.window;

var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;



var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";

var ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_NODE && !ENVIRONMENT_IS_WORKER;







var ENVIRONMENT_IS_PTHREAD = ENVIRONMENT_IS_WORKER && globalThis.name == "em-pthread";

if (ENVIRONMENT_IS_NODE) {
  var worker_threads = require("node:worker_threads");
  globalThis.Worker = worker_threads.Worker;
  ENVIRONMENT_IS_WORKER = !worker_threads.isMainThread;


  ENVIRONMENT_IS_PTHREAD = ENVIRONMENT_IS_WORKER && worker_threads.workerData == "em-pthread";
}




if (!Module["expectedDataFileDownloads"]) Module["expectedDataFileDownloads"] = 0;

Module["expectedDataFileDownloads"]++;

((() => {

  var isPthread = typeof ENVIRONMENT_IS_PTHREAD !== "undefined" && ENVIRONMENT_IS_PTHREAD;
  var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER !== "undefined" && ENVIRONMENT_IS_WASM_WORKER;
  if (isPthread || isWasmWorker) return;
  var isNode = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
  async function loadPackage(metadata) {
    var PACKAGE_PATH = "";
    if (typeof window === "object") {
      PACKAGE_PATH = window["encodeURIComponent"](window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/");
    } else if (typeof process === "undefined" && typeof location !== "undefined") {

      PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
    }
    var PACKAGE_NAME = "C:/Users/Olive/Downloads/New folder (4)/web/index.data";
    var REMOTE_PACKAGE_BASE = "index.data";
    var REMOTE_PACKAGE_NAME = (Module["__parts"] && Module["__parts"]["data"]) || (Module["locateFile"] ? Module["locateFile"](REMOTE_PACKAGE_BASE, "") : REMOTE_PACKAGE_BASE);
    var REMOTE_PACKAGE_SIZE = metadata["remote_package_size"];
    async function fetchRemotePackage(packageName, packageSize) {
      if (isNode) {
        var contents = require("fs").readFileSync(packageName);
        return new Uint8Array(contents).buffer;
      }
      if (!Module["dataFileDownloads"]) Module["dataFileDownloads"] = {};
      try {
        var response = await fetch(packageName);
      } catch (e) {
        throw new Error(`Network Error: ${packageName}`, {
          e
        });
      }
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.url}`);
      }
      const packageData = new Uint8Array(packageSize);
      const headers = response.headers;
      const total = Number(headers.get("Content-Length") || packageSize);
      let loaded = 0;
      Module["setStatus"] && Module["setStatus"]("Downloading data...");
      const reader = response.body.getReader();
      while (1) {
        var {done, value} = await reader.read();
        if (done) break;
        if (loaded + value.length > packageData.length) throw new Error('Game data exceeded its expected size.');
        packageData.set(value, loaded);
        loaded += value.length;
        Module["dataFileDownloads"][packageName] = {
          loaded,
          total
        };
        let totalLoaded = 0;
        let totalSize = 0;
        for (const download of Object.values(Module["dataFileDownloads"])) {
          totalLoaded += download.loaded;
          totalSize += download.total;
        }
        Module["setStatus"] && Module["setStatus"](`Downloading data... (${totalLoaded}/${totalSize})`);
      }
      if (loaded !== packageData.length) throw new Error('Game data was incomplete.');
      return packageData.buffer;
    }
    var fetchPromise;
    var fetched = Module["getPreloadedPackage"] && Module["getPreloadedPackage"](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
    if (!fetched) {


      fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
    }
    async function runWithFS(Module) {
      function assert(check, msg) {
        if (!check) throw new Error(msg);
      }
      Module["FS_createPath"]("/", "assets", true, true);
      Module["FS_createPath"]("/assets", "Gadsme", true, true);
      Module["FS_createPath"]("/assets", "ad-viewer", true, true);
      Module["FS_createPath"]("/assets", "audience_network", true, true);
      Module["FS_createPath"]("/assets", "bin", true, true);
      Module["FS_createPath"]("/assets/bin", "Data", true, true);
      Module["FS_createPath"]("/assets/bin/Data", "Managed", true, true);
      Module["FS_createPath"]("/assets/bin/Data/Managed", "Metadata", true, true);
      Module["FS_createPath"]("/assets/bin/Data/Managed", "Resources", true, true);
      Module["FS_createPath"]("/assets/bin/Data", "Resources", true, true);
      Module["FS_createPath"]("/assets", "bm_networks", true, true);
      Module["FS_createPath"]("/assets", "cache", true, true);
      Module["FS_createPath"]("/assets", "com", true, true);
      Module["FS_createPath"]("/assets/com", "appsflyer", true, true);
      Module["FS_createPath"]("/assets/com/appsflyer", "internal", true, true);
      Module["FS_createPath"]("/assets", "dexopt", true, true);
      Module["FS_createPath"]("/assets", "iads", true, true);
      Module["FS_createPath"]("/assets", "js", true, true);
      Module["FS_createPath"]("/assets", "webview", true, true);
      Module["FS_createPath"]("/", "data", true, true);
      Module["FS_createPath"]("/data", "app", true, true);
      Module["FS_createPath"]("/data/app", "com.candywriter.bitlife", true, true);
      async function processPackageData(arrayBuffer) {
        assert(arrayBuffer, "Loading data file failed.");
        assert(arrayBuffer.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + arrayBuffer.constructor.name);
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;

        for (var file of metadata["files"]) {
          var name = file["filename"];
          var data = byteArray.subarray(file["start"], file["end"]);

          Module["FS_createDataFile"](name, null, data, true, true, true);
        }
        Module["removeRunDependency"]("datafile_C:/Users/Olive/Downloads/New folder (4)/web/index.data");
      }
      Module["addRunDependency"]("datafile_C:/Users/Olive/Downloads/New folder (4)/web/index.data");
      if (!Module["preloadResults"]) Module["preloadResults"] = {};
      Module["preloadResults"][PACKAGE_NAME] = {
        fromCache: false
      };
      if (!fetched) {
        fetched = await fetchPromise;
      }
      await processPackageData(fetched);
    }

    if (Module["FS_createPath"]) {
      runWithFS(Module);
    } else {
      if (!Module["preRun"]) Module["preRun"] = [];
      Module["preRun"].push(runWithFS);
    }
  }
  loadPackage({
    "files": [ {
      "filename": "/assets/1fSkbsSMkf0QNTeK",
      "start": 0,
      "end": 188703
    }, {
      "filename": "/assets/5R1f8D4TJYAbEfv5",
      "start": 188703,
      "end": 375955
    }, {
      "filename": "/assets/B1KY5e6LXK1pY4NZ",
      "start": 375955,
      "end": 562955
    }, {
      "filename": "/assets/Gadsme/mute.caf",
      "start": 562955,
      "end": 570253
    }, {
      "filename": "/assets/HFEAeXjo8vw4IKT8",
      "start": 570253,
      "end": 757305
    }, {
      "filename": "/assets/IKFv7jSMaTPTmNQg",
      "start": 757305,
      "end": 944305
    }, {
      "filename": "/assets/JYiRPUFD3EPBqEQr",
      "start": 944305,
      "end": 1228730
    }, {
      "filename": "/assets/JhjZVKHWC2XsRdql",
      "start": 1228730,
      "end": 1630328
    }, {
      "filename": "/assets/M2BUXYz1txVYeTdY",
      "start": 1630328,
      "end": 1817223
    }, {
      "filename": "/assets/N4ALI6L5yP8PKIxX",
      "start": 1817223,
      "end": 2136671
    }, {
      "filename": "/assets/R1k89dh3eYwo7VJ8",
      "start": 2136671,
      "end": 2325475
    }, {
      "filename": "/assets/SUhzxEl6HKVlhYx8",
      "start": 2325475,
      "end": 2512565
    }, {
      "filename": "/assets/THwC4fbypXZFIMZn",
      "start": 2512565,
      "end": 2831458
    }, {
      "filename": "/assets/TtPubu0VVqQXcPEv",
      "start": 2831458,
      "end": 3018376
    }, {
      "filename": "/assets/UD7Pwcnwl2RRyeH6",
      "start": 3018376,
      "end": 3205309
    }, {
      "filename": "/assets/UnityServicesProjectConfiguration.json",
      "start": 3205309,
      "end": 3206433
    }, {
      "filename": "/assets/X1YVkAWftf4HgEdp",
      "start": 3206433,
      "end": 3395201
    }, {
      "filename": "/assets/Zr6SCVe1CDmm6RPm",
      "start": 3395201,
      "end": 3547525
    }, {
      "filename": "/assets/ZrSdpVIBrk2gPteS",
      "start": 3547525,
      "end": 3735821
    }, {
      "filename": "/assets/a16_shareAd1.png",
      "start": 3735821,
      "end": 3929112
    }, {
      "filename": "/assets/a16_shareAd2.png",
      "start": 3929112,
      "end": 4173805
    }, {
      "filename": "/assets/a16_shareAd3.png",
      "start": 4173805,
      "end": 4246228
    }, {
      "filename": "/assets/a16_shareAd4.png",
      "start": 4246228,
      "end": 4474833
    }, {
      "filename": "/assets/ad-viewer/omid-session-client-v1.js",
      "start": 4474833,
      "end": 4542933
    }, {
      "filename": "/assets/ad-viewer/omsdk-v1.js",
      "start": 4542933,
      "end": 4586857
    }, {
      "filename": "/assets/ad.html",
      "start": 4586857,
      "end": 4603021
    }, {
      "filename": "/assets/android_bridge.js",
      "start": 4603021,
      "end": 4613443
    }, {
      "filename": "/assets/audience_network/classes.dex",
      "start": 4613443,
      "end": 4670519
    }, {
      "filename": "/assets/audience_network/classes2.dex",
      "start": 4670519,
      "end": 9908119
    }, {
      "filename": "/assets/bin/Data/Managed/Metadata/global-metadata.dat",
      "start": 9908119,
      "end": 29082331
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/AWSSDK.Core.dll-resources.dat",
      "start": 29082331,
      "end": 29388339
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/Castle.Core.dll-resources.dat",
      "start": 29388339,
      "end": 29388983
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/Coffee.UIParticle.R.dll-resources.dat",
      "start": 29388983,
      "end": 29389e3
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/DynamicExpresso.Core.dll-resources.dat",
      "start": 29389e3,
      "end": 29395897
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/System.Data.dll-resources.dat",
      "start": 29395897,
      "end": 29489615
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/System.Drawing.dll-resources.dat",
      "start": 29489615,
      "end": 29515068
    }, {
      "filename": "/assets/bin/Data/Managed/Resources/mscorlib.dll-resources.dat",
      "start": 29515068,
      "end": 29852631
    }, {
      "filename": "/assets/bin/Data/Resources/unity default resources",
      "start": 29852631,
      "end": 33636043
    }, {
      "filename": "/assets/bin/Data/RuntimeInitializeOnLoads.json",
      "start": 33636043,
      "end": 33654744
    }, {
      "filename": "/assets/bin/Data/ScriptingAssemblies.json",
      "start": 33654744,
      "end": 33660817
    }, {
      "filename": "/assets/bin/Data/boot.config",
      "start": 33660817,
      "end": 33660992
    }, {
      "filename": "/assets/bin/Data/unity_app_guid",
      "start": 33660992,
      "end": 33661028
    }, {
      "filename": "/assets/bm_networks/gam.bmnetwork",
      "start": 33661028,
      "end": 33661134
    }, {
      "filename": "/assets/bm_networks/gam_dynamic.bmnetwork",
      "start": 33661134,
      "end": 33661256
    }, {
      "filename": "/assets/cache/brazilian_portuguese.bytes",
      "start": 33661256,
      "end": 36314492
    }, {
      "filename": "/assets/cache/domain_fightclub_brazilian_portuguese.bytes",
      "start": 36314492,
      "end": 36933794
    }, {
      "filename": "/assets/cache/domain_fightclub_french.bytes",
      "start": 36933794,
      "end": 37524495
    }, {
      "filename": "/assets/cache/domain_fightclub_german.bytes",
      "start": 37524495,
      "end": 38147092
    }, {
      "filename": "/assets/cache/domain_fightclub_spanish.bytes",
      "start": 38147092,
      "end": 38676787
    }, {
      "filename": "/assets/cache/french.bytes",
      "start": 38676787,
      "end": 41381951
    }, {
      "filename": "/assets/cache/german.bytes",
      "start": 41381951,
      "end": 44121683
    }, {
      "filename": "/assets/cache/spanish.bytes",
      "start": 44121683,
      "end": 46788013
    }, {
      "filename": "/assets/com.moloco.sdk.xenoss.sdkdevkit.mraid.js",
      "start": 46788013,
      "end": 46805253
    }, {
      "filename": "/assets/com/appsflyer/internal/28445207a6f5af97c-",
      "start": 46805253,
      "end": 46811862
    }, {
      "filename": "/assets/com/appsflyer/internal/2b7867f15e66c02ea-",
      "start": 46811862,
      "end": 46819170
    }, {
      "filename": "/assets/com/appsflyer/internal/d1bb394ba89138f2d-",
      "start": 46819170,
      "end": 46822659
    }, {
      "filename": "/assets/com/appsflyer/internal/eebc3677933725bab-",
      "start": 46822659,
      "end": 46836111
    }, {
      "filename": "/assets/dexopt/baseline.prof",
      "start": 46836111,
      "end": 46851973
    }, {
      "filename": "/assets/dexopt/baseline.profm",
      "start": 46851973,
      "end": 46852961
    }, {
      "filename": "/assets/dic",
      "start": 46852961,
      "end": 46856977
    }, {
      "filename": "/assets/didomi_iab_config_v3.json",
      "start": 46856977,
      "end": 47677638
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ar-JO.json",
      "start": 47677638,
      "end": 47702677
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ar.json",
      "start": 47702677,
      "end": 47734387
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_az-AZ.json",
      "start": 47734387,
      "end": 47759198
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_be.json",
      "start": 47759198,
      "end": 47800725
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_bg.json",
      "start": 47800725,
      "end": 47842970
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_bn-IN.json",
      "start": 47842970,
      "end": 47897487
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_bs.json",
      "start": 47897487,
      "end": 47920127
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ca.json",
      "start": 47920127,
      "end": 47944547
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_cs.json",
      "start": 47944547,
      "end": 47968321
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_cy.json",
      "start": 47968321,
      "end": 47990065
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_da.json",
      "start": 47990065,
      "end": 48012249
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_de-AT.json",
      "start": 48012249,
      "end": 48037567
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_de-CH.json",
      "start": 48037567,
      "end": 48062885
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_de.json",
      "start": 48062885,
      "end": 48088390
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_el.json",
      "start": 48088390,
      "end": 48133623
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_en-CA.json",
      "start": 48133623,
      "end": 48154724
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_en-GB.json",
      "start": 48154724,
      "end": 48175813
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_en-NZ.json",
      "start": 48175813,
      "end": 48196902
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_es.json",
      "start": 48196902,
      "end": 48222562
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_et.json",
      "start": 48222562,
      "end": 48243634
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_eu.json",
      "start": 48243634,
      "end": 48266361
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_fi.json",
      "start": 48266361,
      "end": 48287263
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_fil.json",
      "start": 48287263,
      "end": 48312139
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_fr-BE.json",
      "start": 48312139,
      "end": 48338442
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_fr-CA.json",
      "start": 48338442,
      "end": 48364767
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_fr.json",
      "start": 48364767,
      "end": 48391161
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_gl.json",
      "start": 48391161,
      "end": 48414518
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_he.json",
      "start": 48414518,
      "end": 48444359
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_hi-IN.json",
      "start": 48444359,
      "end": 48498908
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_hr.json",
      "start": 48498908,
      "end": 48521441
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_hu.json",
      "start": 48521441,
      "end": 48548135
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_id.json",
      "start": 48548135,
      "end": 48570463
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_it.json",
      "start": 48570463,
      "end": 48595592
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ja.json",
      "start": 48595592,
      "end": 48626700
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ka.json",
      "start": 48626700,
      "end": 48686206
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ko.json",
      "start": 48686206,
      "end": 48708750
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_lt.json",
      "start": 48708750,
      "end": 48731854
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_lv.json",
      "start": 48731854,
      "end": 48755652
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_mk-MK.json",
      "start": 48755652,
      "end": 48795524
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ms.json",
      "start": 48795524,
      "end": 48814627
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_mt.json",
      "start": 48814627,
      "end": 48839341
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_nl-BE.json",
      "start": 48839341,
      "end": 48863759
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_nl.json",
      "start": 48863759,
      "end": 48888278
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_no.json",
      "start": 48888278,
      "end": 48910041
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_pl.json",
      "start": 48910041,
      "end": 48935105
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_pt-BR.json",
      "start": 48935105,
      "end": 48958683
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_pt-PT.json",
      "start": 48958683,
      "end": 48982936
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ro.json",
      "start": 48982936,
      "end": 49008703
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_ru.json",
      "start": 49008703,
      "end": 49051056
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sk.json",
      "start": 49051056,
      "end": 49074817
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sl.json",
      "start": 49074817,
      "end": 49096741
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sq.json",
      "start": 49096741,
      "end": 49122390
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sr-Latn.json",
      "start": 49122390,
      "end": 49145305
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sr.json",
      "start": 49145305,
      "end": 49184248
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sv.json",
      "start": 49184248,
      "end": 49206667
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_sw.json",
      "start": 49206667,
      "end": 49228588
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_th.json",
      "start": 49228588,
      "end": 49277976
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_tl.json",
      "start": 49277976,
      "end": 49302323
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_tr.json",
      "start": 49302323,
      "end": 49326344
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_uk.json",
      "start": 49326344,
      "end": 49365396
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_vi.json",
      "start": 49365396,
      "end": 49395368
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_zh-CN.json",
      "start": 49395368,
      "end": 49413412
    }, {
      "filename": "/assets/didomi_iab_purposes_v3_zh-TW.json",
      "start": 49413412,
      "end": 49431134
    }, {
      "filename": "/assets/didomi_master_config.json",
      "start": 49431134,
      "end": 49441517
    }, {
      "filename": "/assets/eBRUdUtMT3MQ0bdS",
      "start": 49441517,
      "end": 49758975
    }, {
      "filename": "/assets/favicon.ico",
      "start": 49758975,
      "end": 49758975
    }, {
      "filename": "/assets/fyb_iframe_endcard_tmpl.html",
      "start": 49758975,
      "end": 49759495
    }, {
      "filename": "/assets/fyb_static_endcard_tmpl.html",
      "start": 49759495,
      "end": 49762845
    }, {
      "filename": "/assets/genesis_argue_friend.csv",
      "start": 49762845,
      "end": 49763381
    }, {
      "filename": "/assets/genesis_askout_classmate.csv",
      "start": 49763381,
      "end": 49763856
    }, {
      "filename": "/assets/genesis_askout_friend.csv",
      "start": 49763856,
      "end": 49764325
    }, {
      "filename": "/assets/genesis_askout_inline.csv",
      "start": 49764325,
      "end": 49764725
    }, {
      "filename": "/assets/genesis_attacks_hero.csv",
      "start": 49764725,
      "end": 49765217
    }, {
      "filename": "/assets/genesis_compliment_friend.csv",
      "start": 49765217,
      "end": 49765695
    }, {
      "filename": "/assets/genesis_compliment_lover.csv",
      "start": 49765695,
      "end": 49766122
    }, {
      "filename": "/assets/genesis_compliment_mother.csv",
      "start": 49766122,
      "end": 49766600
    }, {
      "filename": "/assets/genesis_conversation_friend.csv",
      "start": 49766600,
      "end": 49767020
    }, {
      "filename": "/assets/genesis_conversation_parent.csv",
      "start": 49767020,
      "end": 49767504
    }, {
      "filename": "/assets/genesis_crime.csv",
      "start": 49767504,
      "end": 49768318
    }, {
      "filename": "/assets/genesis_gift_classmate.csv",
      "start": 49768318,
      "end": 49768780
    }, {
      "filename": "/assets/genesis_gift_parent.csv",
      "start": 49768780,
      "end": 49769164
    }, {
      "filename": "/assets/genesis_gift_sibling.csv",
      "start": 49769164,
      "end": 49769622
    }, {
      "filename": "/assets/genesis_give_money_parent.csv",
      "start": 49769622,
      "end": 49770023
    }, {
      "filename": "/assets/genesis_give_money_sibling.csv",
      "start": 49770023,
      "end": 49770492
    }, {
      "filename": "/assets/genesis_hero_death.csv",
      "start": 49770492,
      "end": 49770895
    }, {
      "filename": "/assets/genesis_hookup.csv",
      "start": 49770895,
      "end": 49771370
    }, {
      "filename": "/assets/genesis_insult.csv",
      "start": 49771370,
      "end": 49771848
    }, {
      "filename": "/assets/genesis_lawsuit.csv",
      "start": 49771848,
      "end": 49772458
    }, {
      "filename": "/assets/genesis_money.csv",
      "start": 49772458,
      "end": 49773121
    }, {
      "filename": "/assets/genesis_npc_attacks.csv",
      "start": 49773121,
      "end": 49773586
    }, {
      "filename": "/assets/genesis_npc_attacks_sibling.csv",
      "start": 49773586,
      "end": 49774052
    }, {
      "filename": "/assets/genesis_npc_attacks_vampire.csv",
      "start": 49774052,
      "end": 49774874
    }, {
      "filename": "/assets/genesis_party.csv",
      "start": 49774874,
      "end": 49775344
    }, {
      "filename": "/assets/genesis_paywall.csv",
      "start": 49775344,
      "end": 49775903
    }, {
      "filename": "/assets/genesis_paywall_bundle.csv",
      "start": 49775903,
      "end": 49776308
    }, {
      "filename": "/assets/genesis_paywall_darkly_expansion_packs.csv",
      "start": 49776308,
      "end": 49776884
    }, {
      "filename": "/assets/genesis_paywall_golden_neko.csv",
      "start": 49776884,
      "end": 49777412
    }, {
      "filename": "/assets/genesis_rewarded_video.csv",
      "start": 49777412,
      "end": 49778253
    }, {
      "filename": "/assets/genesis_safe_sex_friend.csv",
      "start": 49778253,
      "end": 49778730
    }, {
      "filename": "/assets/genesis_spend_time_parent.csv",
      "start": 49778730,
      "end": 49779136
    }, {
      "filename": "/assets/google-services-desktop.json",
      "start": 49779136,
      "end": 49780511
    }, {
      "filename": "/assets/google-services.json",
      "start": 49780511,
      "end": 49781886
    }, {
      "filename": "/assets/ia_js_load_monitor.txt",
      "start": 49781886,
      "end": 49782854
    }, {
      "filename": "/assets/ia_mraid_bridge.txt",
      "start": 49782854,
      "end": 49811484
    }, {
      "filename": "/assets/iads/controllerVersion",
      "start": 49811484,
      "end": 49811488
    }, {
      "filename": "/assets/iads/index.css",
      "start": 49811488,
      "end": 49833861
    }, {
      "filename": "/assets/iads/index.html",
      "start": 49833861,
      "end": 49834460
    }, {
      "filename": "/assets/iads/index.js",
      "start": 49834460,
      "end": 50695582
    }, {
      "filename": "/assets/iads/mobileController.html",
      "start": 50695582,
      "end": 50732864
    }, {
      "filename": "/assets/iads/mobileController.min.css",
      "start": 50732864,
      "end": 50740972
    }, {
      "filename": "/assets/iads/sdk_controller.min.gz.js",
      "start": 50740972,
      "end": 51307098
    }, {
      "filename": "/assets/isdk",
      "start": 51307098,
      "end": 51938082
    }, {
      "filename": "/assets/jBtY4HCXSfC8PlWN",
      "start": 51938082,
      "end": 52125089
    }, {
      "filename": "/assets/jDmmf9yDfKamGZ71",
      "start": 52125089,
      "end": 52312613
    }, {
      "filename": "/assets/js/dcs-encoder.js",
      "start": 52312613,
      "end": 52370736
    }, {
      "filename": "/assets/js/gpp.js",
      "start": 52370736,
      "end": 52508376
    }, {
      "filename": "/assets/js/privacy-signals.js",
      "start": 52508376,
      "end": 52512740
    }, {
      "filename": "/assets/k8WYnIgBmwmrTyBJ",
      "start": 52512740,
      "end": 52791353
    }, {
      "filename": "/assets/kngxFnmJqmb5ahto",
      "start": 52791353,
      "end": 52980133
    }, {
      "filename": "/assets/mbridge_download_dialog_view.xml",
      "start": 52980133,
      "end": 53005357
    }, {
      "filename": "/assets/mraid-bridge.js",
      "start": 53005357,
      "end": 53013326
    }, {
      "filename": "/assets/mraid.js",
      "start": 53013326,
      "end": 53027726
    }, {
      "filename": "/assets/mraid3.js",
      "start": 53027726,
      "end": 53062248
    }, {
      "filename": "/assets/nfE2IG9Pjy4YO4Ml",
      "start": 53062248,
      "end": 53381156
    }, {
      "filename": "/assets/package.json",
      "start": 53381156,
      "end": 53381484
    }, {
      "filename": "/assets/rv_binddatas.xml",
      "start": 53381484,
      "end": 53383556
    }, {
      "filename": "/assets/sOuq7avfja65abtt",
      "start": 53383556,
      "end": 53569850
    }, {
      "filename": "/assets/sVjtArQn2ry0xVtI",
      "start": 53569850,
      "end": 53756965
    }, {
      "filename": "/assets/sdk.bin",
      "start": 53756965,
      "end": 54490847
    }, {
      "filename": "/assets/sdk_core.min.js",
      "start": 54490847,
      "end": 54767103
    }, {
      "filename": "/assets/sdk_core_v308.min.js",
      "start": 54767103,
      "end": 55043359
    }, {
      "filename": "/assets/ttyRbnlGJl8xAk0x",
      "start": 55043359,
      "end": 55230288
    }, {
      "filename": "/assets/ui.js",
      "start": 55230288,
      "end": 55234361
    }, {
      "filename": "/assets/ulhluKKIyw0FWQwo",
      "start": 55234361,
      "end": 55421578
    }, {
      "filename": "/assets/version.json",
      "start": 55421578,
      "end": 55423582
    }, {
      "filename": "/assets/webview/web_sdk.html",
      "start": 55423582,
      "end": 55423854
    }, {
      "filename": "/assets/webview/web_sdk_utilities.js",
      "start": 55423854,
      "end": 55443601
    }, {
      "filename": "/assets/ydUQFcBiB87fjm2j",
      "start": 55443601,
      "end": 55630590
    }, {
      "filename": "/data/app/com.candywriter.bitlife/base.apk",
      "start": 55630590,
      "end": 258544231
    }, {
      "filename": "/image.bin",
      "start": 258544231,
      "end": 388993639
    } ],
    "remote_package_size": 388993639
  });
}))();



Error.stackTraceLimit = 400;

if (typeof WorkerGlobalScope === "undefined" && typeof Module !== "undefined" && Module.printErr) Module.printErr("[build] AndroidRecomp 0.6.1, threads ON, -O2, built 2026-12-05 00:04:13");

if (typeof WorkerGlobalScope === "undefined" && typeof Module !== "undefined" && Module.printErr) Module.printErr("[build] Unity data: UnityFS v8 5.x.x/6000.3.9f1, 6995839 bytes (header says 6995839), block info LZ4HC 1031->2253, flags 0x243");

if (typeof WorkerGlobalScope === "undefined" && typeof window !== "undefined") {
  window.ARECOMP_ASPECT = "9:16";
  if (window.arecompFit) window.arecompFit();
}


var programArgs = [];

var thisProgram = "./this.program";

var quit_ = (status, toThrow) => {
  throw toThrow;
};



var _scriptName = globalThis.document?.currentScript?.src;

if (typeof __filename !== "undefined") {

  _scriptName = __filename;
} else if (ENVIRONMENT_IS_WORKER) {
  _scriptName = self.location.href;
}


var scriptDirectory = "";

function locateFile(path) {
  if (Module["locateFile"]) {
    return Module["locateFile"](path, scriptDirectory);
  }
  return scriptDirectory + path;
}


var readAsync, readBinary;

if (ENVIRONMENT_IS_NODE) {


  var fs = require("node:fs");
  scriptDirectory = __dirname + "/";

  readBinary = filename => {

    filename = isFileURI(filename) ? new URL(filename) : filename;
    var ret = fs.readFileSync(filename);
    return ret;
  };
  readAsync = async (filename, binary = true) => {

    filename = isFileURI(filename) ? new URL(filename) : filename;
    var ret = fs.readFileSync(filename, binary ? undefined : "utf8");
    return ret;
  };

  if (process.argv.length > 1) {
    thisProgram = process.argv[1].replace(/\\/g, "/");
  }
  programArgs = process.argv.slice(2);

  if (typeof module !== "undefined") {
    module["exports"] = Module;
  }
  quit_ = (status, toThrow) => {
    process.exitCode = status;
    throw toThrow;
  };
} else


if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
  try {
    scriptDirectory = new URL(".", _scriptName).href;
  } catch {}


  if (!ENVIRONMENT_IS_NODE) {

    if (ENVIRONMENT_IS_WORKER) {
      readBinary = url => {
        var xhr = new XMLHttpRequest;
        xhr.open("GET", url, false);
        xhr.responseType = "arraybuffer";
        xhr.send(null);
        return new Uint8Array(  (xhr.response));
      };
    }
    readAsync = async url => {




      if (isFileURI(url)) {
        return new Promise((resolve, reject) => {
          var xhr = new XMLHttpRequest;
          xhr.open("GET", url, true);
          xhr.responseType = "arraybuffer";
          xhr.onload = () => {
            if (xhr.status == 200 || (xhr.status == 0 && xhr.response)) {

              resolve(xhr.response);
              return;
            }
            reject(xhr.status);
          };
          xhr.onerror = reject;
          xhr.send(null);
        });
      }
      var response = await fetch(url, {
        credentials: "same-origin"
      });
      if (response.ok) {
        return response.arrayBuffer();
      }
      throw new Error(response.status + " : " + response.url);
    };
  }
} else {}







var defaultPrint = console.log.bind(console);

var defaultPrintErr = console.error.bind(console);

if (ENVIRONMENT_IS_NODE) {
  var utils = require("node:util");
  var stringify = a => typeof a === "object" ? utils.inspect(a) : a;
  defaultPrint = (...args) => fs.writeSync(1, args.map(stringify).join(" ") + "\n");
  defaultPrintErr = (...args) => fs.writeSync(2, args.map(stringify).join(" ") + "\n");
}

var out = defaultPrint;

var err = defaultPrintErr;











var wasmBinary;



var wasmModule;






var ABORT = false;




var EXITSTATUS;





  function assert(condition, text) {
  if (!condition) {



    abort(text);
  }
}




 var isFileURI = filename => filename.startsWith("file://");




class EmscriptenEH {}






function growMemViews() {

  if (wasmMemory.buffer != HEAP8.buffer) {
    updateMemoryViews();
  }
}

if (ENVIRONMENT_IS_NODE && (ENVIRONMENT_IS_PTHREAD)) {

  globalThis.self = globalThis;
  var parentPort = worker_threads.parentPort;



  if (!globalThis.postMessage) {
    parentPort.on("message", msg => globalThis.onmessage?.({
      data: msg
    }));
    globalThis.postMessage = msg => parentPort.postMessage(msg);
  }





  process.on("uncaughtException", err => {
    postMessage({
      cmd: CMD_UNCAUGHT_EXN,
      error: err
    });



    process.exit(1);
  });
}


var runtimeInitialized = false;



function getMemoryBuffer() {
  return wasmMemory.buffer;
}

function updateMemoryViews() {


  if (HEAP8?.buffer?.growable) return;
  var b = getMemoryBuffer();
  HEAP8 = new Int8Array(b);
  HEAP16 = new Int16Array(b);
  HEAPU8 = new Uint8Array(b);
  HEAPU16 = new Uint16Array(b);
  HEAP32 = new Int32Array(b);
  HEAPU32 = new Uint32Array(b);
  HEAPF32 = new Float32Array(b);
  HEAPF64 = new Float64Array(b);
  HEAP64 = new BigInt64Array(b);
  HEAPU64 = new BigUint64Array(b);
}




function initMemory() {
  if ((ENVIRONMENT_IS_PTHREAD)) {
    return;
  }
  {
    var INITIAL_MEMORY = 268435456;
      wasmMemory = new WebAssembly.Memory({
      "initial": BigInt(INITIAL_MEMORY / 65536),





      "maximum": 131072n,
      "shared": true,
      "address": "i64"
    });
  }
  updateMemoryViews();
}





function preRun() {
  var preRun = Module["preRun"];
  if (preRun) {
    if (typeof preRun === "function") preRun = [ preRun ];
    onPreRuns.push(...preRun);
  }

  callRuntimeCallbacks(onPreRuns);
}

function initRuntime() {
  runtimeInitialized = true;
  if (ENVIRONMENT_IS_PTHREAD) return;

  if (!Module["noFSInit"] && !FS.initialized) FS.init();
  TTY.init();

  wasmExports["__wasm_call_ctors"]();

  FS.ignorePermissions = false;
}

function postRun() {
  var postRun = Module["postRun"];
  if (postRun) {
    if (typeof postRun === "function") postRun = [ postRun ];
    onPostRuns.push(...postRun);
  }

  callRuntimeCallbacks(onPostRuns);
}



 function abort(what) {
  Module["onAbort"]?.(what);
  what = `Aborted(${what})`;


  err(what);
  ABORT = true;
  what += ". Build with -sASSERTIONS for more info.";








  throw new WebAssembly.RuntimeError(what);
}

var wasmBinaryFile;

function findWasmBinary() {


  return (Module["__parts"] && Module["__parts"]["wasm"]) || locateFile("index.wasm");
}

function getBinarySync(file) {
  if (readBinary) {
    return readBinary(file);
  }


  throw "both async and sync fetching of the wasm failed";
}

async function getWasmBinary(binaryFile) {

  if (!wasmBinary) {

    try {

      return await readAsync(binaryFile);
    } catch {}
  }

  return getBinarySync(binaryFile);
}

async function instantiateArrayBuffer(binaryFile, imports) {
  try {
    var binary = await getWasmBinary(binaryFile);
    var instance = await WebAssembly.instantiate(binary, imports);
    return instance;
  } catch (reason) {
    err(`failed to asynchronously prepare wasm: ${reason}`);
    abort(reason);
  }
}

async function instantiateAsync(binary, binaryFile, imports) {
  if (!binary && !isFileURI(binaryFile) && !ENVIRONMENT_IS_NODE) {
    try {
      var response = fetch(binaryFile, {
        credentials: "same-origin"
      });
      var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
      return instantiationResult;
    } catch (reason) {


      err(`wasm streaming compile failed: ${reason}`);
      err("falling back to ArrayBuffer instantiation");
    }
  }
  return instantiateArrayBuffer(binaryFile, imports);
}

function getWasmImports() {
  assignWasmImports();

  var imports = {
    "env": wasmImports,
    "wasi_snapshot_preview1": wasmImports
  };
  return imports;
}



async function createWasm() {



  function receiveInstance(instance, module) {
    wasmExports = instance.exports;
    wasmExports = applySignatureConversions(wasmExports);
    registerTLSInit(wasmExports["_emscripten_tls_init"]);
    assignWasmExports(wasmExports);

    wasmModule = module;
    return wasmExports;
  }

  function receiveInstantiationResult(result) {


    return receiveInstance(result["instance"], result["module"]);
  }
  var info = getWasmImports();






  var instantiateWasm = Module["instantiateWasm"];
  if (instantiateWasm) {
    return new Promise(resolve => {
      instantiateWasm(info, (inst, mod) => resolve(receiveInstance(inst, mod)));
    });
  }
  if ((ENVIRONMENT_IS_PTHREAD)) {


    var instance = new WebAssembly.Instance(wasmModule, getWasmImports());
    return receiveInstance(instance, wasmModule);
  }
  wasmBinaryFile ??= findWasmBinary();
  var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info);
  var exports = receiveInstantiationResult(result);
  return exports;
}



const CMD_CALL_HANDLER = 9;

const CMD_CHECK_MAILBOX = 4;

const CMD_LOAD = 1;

const CMD_LOADED = 3;

const CMD_RUN = 2;

const CMD_UNCAUGHT_EXN = 8;

class ExitStatus {
  name="ExitStatus";
  constructor(status) {
    this.message = `Program terminated with exit(${status})`;
    this.status = status;
  }
}

  var HEAP8;

const CMD_CLEANUP_THREAD = 6;

const CMD_SPAWN_THREAD = 5;

  var HEAP32;

var callRuntimeCallbacks = callbacks => {
  while (callbacks.length > 0) {

    callbacks.shift()(Module);
  }
};

var onPreRuns = [];

var addOnPreRun = cb => onPreRuns.push(cb);

var dependenciesPromise = null;

var dependenciesPromiseResolve = null;

var resolveRunDependencies = async () => dependenciesPromise;

var runDependencies = 0;

var removeRunDependency = id => {
  runDependencies--;
  Module["monitorRunDependencies"]?.(runDependencies);
  if (!runDependencies) {
    dependenciesPromiseResolve();
  }
};

var addRunDependency = id => {
  if (!runDependencies) {
    dependenciesPromise = new Promise(resolve => dependenciesPromiseResolve = resolve);
  }
  runDependencies++;
  Module["monitorRunDependencies"]?.(runDependencies);
};

var handleException = e => {





  if (e instanceof ExitStatus || e == "unwind") {
    return EXITSTATUS;
  }
  quit_(1, e);
};

var runtimeKeepaliveCounter = 0;

var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;

  var HEAP64;

  var HEAPF64;

var stackAlloc = sz => __emscripten_stack_alloc(sz);

var serializeProxiedArgs = callArgs => {
  var bufSize = 8 * callArgs.length * 2;
  var args = stackAlloc(bufSize);
  var b = ((args) / 8);
  for (var arg of callArgs) {
    if (typeof arg === "bigint") {

      (growMemViews(), HEAP64)[b++] = 1n;
      (growMemViews(), HEAP64)[b++] = arg;
    } else {

      (growMemViews(), HEAP64)[b++] = 0n;
      (growMemViews(), HEAPF64)[b++] = arg;
    }
  }
  return [ args, bufSize ];
};

var stackRestore = val => __emscripten_stack_restore(val);

var stackSave = () => _emscripten_stack_get_current();

var withStackSave = f => {
  var stack = stackSave();
  var ret = f();
  stackRestore(stack);
  return ret;
};

  var proxyToMainThread = (funcIndex, emAsmAddr, proxyMode, ...callArgs) => withStackSave(() => {
  var [bufPtr, bufSize] = serializeProxiedArgs(callArgs);
  return __emscripten_run_js_on_main_thread(funcIndex, emAsmAddr, bufSize, bufPtr, proxyMode);
});

function exitOnMainThread(returnCode) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(0, 0, 0, returnCode);
  _exit(returnCode);
}

function _proc_exit(code) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(1, 0, 1, code);
  EXITSTATUS = code;
  if (!keepRuntimeAlive()) {
    PThread.terminateAllThreads();
    Module["onExit"]?.(code);
    ABORT = true;
  }
  quit_(code, new ExitStatus(code));
}

  var exitJS = (status, implicit) => {
  EXITSTATUS = status;
  if (ENVIRONMENT_IS_PTHREAD) {





    exitOnMainThread(status);
    throw "unwind";
  }
  _proc_exit(status);
};

var maybeExit = () => {
  if (!keepRuntimeAlive()) {
    try {
      if (ENVIRONMENT_IS_PTHREAD) {



        if (_pthread_self()) __emscripten_thread_exit(EXITSTATUS);
        return;
      }
      _exit(EXITSTATUS);
    } catch (e) {
      handleException(e);
    }
  }
};

var callUserCallback = (func, ...args) => {
  if (ABORT) {
    return;
  }
  try {
    return func(...args);
  } catch (e) {
    handleException(e);
  } finally {
    maybeExit();
  }
};

const INT53_MAX = 9007199254740992;

const INT53_MIN = -9007199254740992;

var bigintToI53Checked = num => (num < INT53_MIN || num > INT53_MAX) ? NaN : Number(num);

var waitAsyncPolyfilled = !Atomics.waitAsync;

function __emscripten_thread_mailbox_await(pthread_ptr) {
  pthread_ptr = bigintToI53Checked(pthread_ptr);
  if (!waitAsyncPolyfilled) {






    var wait = Atomics.waitAsync((growMemViews(), HEAP32), ((pthread_ptr) / 4), pthread_ptr);
    wait.value.then(checkMailbox);
    var waitingAsync = pthread_ptr + 204;
    Atomics.store((growMemViews(), HEAP32), ((waitingAsync) / 4), 1);
  }
}

var checkMailbox = () => {





  var pthread_ptr = _pthread_self();
  if (!pthread_ptr) return;
  callUserCallback(() => {




    __emscripten_thread_mailbox_await(pthread_ptr);
    __emscripten_check_mailbox();
  });
};

var cleanupThread = pthread_ptr => {
  var worker = PThread.pthreads[pthread_ptr];
  PThread.returnWorkerToPool(worker);
};

const EAGAIN = 6;

var spawnThread = threadParams => {
  var worker = PThread.getNewWorker();
  if (!worker) {

    return EAGAIN;
  }

  PThread.pthreads[threadParams.pthread_ptr] = worker;
  worker.pthread_ptr = threadParams.pthread_ptr;
  var msg = {
    cmd: CMD_RUN,
    start_routine: threadParams.startRoutine,
    arg: threadParams.arg,
    pthread_ptr: threadParams.pthread_ptr
  };


  msg.moduleCanvasId = threadParams.moduleCanvasId;
  msg.offscreenCanvases = threadParams.offscreenCanvases;

  worker.postMessage(msg, threadParams.transferList);
  return 0;
};

var terminateWorker = worker => {
  worker.terminate();





  worker.onmessage = e => {};
};

var wasmMemory;

var PThread = {
  unusedWorkers: [],
  tlsInitFunctions: [],
  pthreads: {},
  init() {
    if ((!(ENVIRONMENT_IS_PTHREAD))) {
      PThread.initMainThread();
    }
  },
  initMainThread() {
    var pthreadPoolSize = 40;

    while (pthreadPoolSize--) {
      PThread.allocateUnusedWorker();
    }


    addOnPreRun(async () => {
      var pthreadPoolReady = PThread.loadWasmModuleToAllWorkers();
      addRunDependency("loading-workers");
      await pthreadPoolReady;
      removeRunDependency("loading-workers");
    });
  },
  terminateAllThreads: () => {






    for (var worker of Object.values(PThread.pthreads)) {
      terminateWorker(worker);
    }
    for (var worker of PThread.unusedWorkers) {
      terminateWorker(worker);
    }
    PThread.unusedWorkers = [];
    PThread.pthreads = {};
  },
  clearMailboxAwait: pthread_ptr => {
    if (!waitAsyncPolyfilled) {
      Atomics.notify((growMemViews(), HEAP32), ((pthread_ptr) / 4));
    }
  },
  terminateRuntime: () => {
    PThread.terminateAllThreads();
    var pthread_ptr = _pthread_self();
    ___set_thread_state(0, 0, 0, 1);
    PThread.clearMailboxAwait(pthread_ptr);
  },
  returnWorkerToPool: worker => {






    var pthread_ptr = worker.pthread_ptr;
    delete PThread.pthreads[pthread_ptr];


    PThread.unusedWorkers.push(worker);



    worker.pthread_ptr = 0;



    PThread.clearMailboxAwait(pthread_ptr);


    __emscripten_thread_free_data(pthread_ptr);
  },
  receiveOffscreenCanvases(data) {
    if (typeof GL !== "undefined") {
      Object.assign(GL.offscreenCanvases, data.offscreenCanvases);
      if (!Module["canvas"] && data.moduleCanvasId && GL.offscreenCanvases[data.moduleCanvasId]) {
        Module["canvas"] = GL.offscreenCanvases[data.moduleCanvasId].offscreenCanvas;
        Module["canvas"].id = data.moduleCanvasId;
      }
    }
  },
  threadInitTLS() {


    PThread.tlsInitFunctions.forEach(f => f());
  },
  loadWasmModuleToWorker: worker => new Promise(onFinishedLoading => {
    worker.onmessage = e => {
      var d = e.data;
      var cmd = d.cmd;



      if (d.targetThread && d.targetThread != _pthread_self()) {
        var targetWorker = PThread.pthreads[d.targetThread];
        targetWorker?.postMessage(d);
        return;
      }
      if (d === "setimmediate" || d === "_si") {


        worker.postMessage(d);
        return;
      }
      switch (cmd) {
       case CMD_CHECK_MAILBOX:
        checkMailbox();
        break;

       case CMD_SPAWN_THREAD:
        spawnThread(d);
        break;

       case CMD_CLEANUP_THREAD:



        callUserCallback(() => cleanupThread(d.thread));
        break;

       case CMD_LOADED:
        if (ENVIRONMENT_IS_NODE && !worker.strongref) {



          worker.unref();
        }
        onFinishedLoading(worker);
        break;

       case CMD_UNCAUGHT_EXN:



        worker.onerror(d.error);
        break;

       case CMD_CALL_HANDLER:
        Module[d.handler](...d.args);
        break;

       default:



        if (cmd) err(`worker sent an unknown command ${cmd}`);
      }
    };
    worker.onerror = e => {
      var message = "worker sent an error!";
      err(`${message} ${e.filename}:${e.lineno}: ${e.message}`);
      throw e;
    };
    if (ENVIRONMENT_IS_NODE) {
      worker.on("message", data => worker.onmessage({
        data
      }));
      worker.on("error", e => worker.onerror(e));
    }


    var handlers = [];
    var knownHandlers = [ "onExit", "onAbort", "print", "printErr" ];
    for (var handler of knownHandlers) {
      if (Module.propertyIsEnumerable(handler)) {
        handlers.push(handler);
      }
    }

    worker.postMessage({
      cmd: CMD_LOAD,
      handlers,
      wasmMemory,
      wasmModule
    });
  }),
  async loadWasmModuleToAllWorkers() {

    if (ENVIRONMENT_IS_PTHREAD) {
      return;
    }
    let pthreadPoolReady = Promise.all(PThread.unusedWorkers.map(PThread.loadWasmModuleToWorker));
    return pthreadPoolReady;
  },
  allocateUnusedWorker() {
    var worker;
    var pthreadMainJs = _scriptName;
    worker = new Worker(pthreadMainJs, {


      "workerData": "em-pthread",


      "name": "em-pthread"
    });
    PThread.unusedWorkers.push(worker);
    return worker;
  },
  getNewWorker() {
    if (PThread.unusedWorkers.length == 0) {

      var newWorker = PThread.allocateUnusedWorker();
      PThread.loadWasmModuleToWorker(newWorker);
    }
    return PThread.unusedWorkers.pop();
  }
};

var onPostRuns = [];

var addOnPostRun = cb => onPostRuns.push(cb);

  var HEAPU64;

function establishStackSpace(pthread_ptr) {
  var stackHigh = Number((growMemViews(), HEAPU64)[(((pthread_ptr) + (80)) / 8)]);
  var stackSize = Number((growMemViews(), HEAPU64)[(((pthread_ptr) + (88)) / 8)]);
  var stackLow = stackHigh - stackSize;


  _emscripten_stack_set_limits(stackHigh, stackLow);

  stackRestore(stackHigh);
}

var wasmTableMirror = [];

var getWasmTableEntry = funcPtr => {



  funcPtr = Number(funcPtr);
  var func = wasmTableMirror[funcPtr];
  if (!func) {
      wasmTableMirror[funcPtr] = func = wasmTable.get(BigInt(funcPtr));
  }
  return func;
};

var invokeEntryPoint = (ptr, arg) => {



  runtimeKeepaliveCounter = 0;






  noExitRuntime = 0;









  var result = ((a1 => Number(getWasmTableEntry(ptr).call(null, BigInt(a1)))))(arg);
  function finish(result) {



    if (keepRuntimeAlive()) {
      EXITSTATUS = result;
      return;
    }
    __emscripten_thread_exit(result);
  }
  finish(result);
};

var noExitRuntime = true;

var registerTLSInit = tlsInitFunc => PThread.tlsInitFunctions.push(tlsInitFunc);

  var HEAPU8;

var UTF8Decoder = globalThis.TextDecoder && new TextDecoder;







 var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => {
  var maxIdx = idx + maxBytesToRead;
  if (ignoreNul) return maxIdx;




  while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
  return idx;
};










 var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => {
  var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);

  if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
    return UTF8Decoder.decode(heapOrArray.buffer instanceof ArrayBuffer ? heapOrArray.subarray(idx, endPtr) : heapOrArray.slice(idx, endPtr));
  }
  var str = "";
  while (idx < endPtr) {




    var u0 = heapOrArray[idx++];
    if (!(u0 & 128)) {
      str += String.fromCharCode(u0);
      continue;
    }
    var u1 = heapOrArray[idx++] & 63;
    if ((u0 & 224) == 192) {
      str += String.fromCharCode(((u0 & 31) << 6) | u1);
      continue;
    }
    var u2 = heapOrArray[idx++] & 63;
    if ((u0 & 240) == 224) {
      u0 = ((u0 & 15) << 12) | (u1 << 6) | u2;
    } else {
      u0 = ((u0 & 7) << 18) | (u1 << 12) | (u2 << 6) | (heapOrArray[idx++] & 63);
    }
    if (u0 < 65536) {
      str += String.fromCharCode(u0);
    } else {
      var ch = u0 - 65536;
      str += String.fromCharCode(55296 | (ch >> 10), 56320 | (ch & 1023));
    }
  }
  return str;
};

var UTF8ToString_cache = {};













 var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => {


  var useCache = maxBytesToRead == null && ptr >= 131530752 && ptr < 141029804;
  if (useCache) {
    var rtn = UTF8ToString_cache[ptr];
    if (rtn != null) {
      return rtn;
    }
  }
  var rtn = ptr ? UTF8ArrayToString((growMemViews(), HEAPU8), ptr, maxBytesToRead, ignoreNul) : "";
  if (useCache) {
    UTF8ToString_cache[ptr] = rtn;
  }
  return rtn;
};

function ___assert_fail(condition, filename, line, func) {
  condition = bigintToI53Checked(condition);
  filename = bigintToI53Checked(filename);
  func = bigintToI53Checked(func);
  return abort(`Assertion failed: ${UTF8ToString(condition)}, at: ` + [ filename ? UTF8ToString(filename) : "unknown filename", line, func ? UTF8ToString(func) : "unknown function" ]);
}

const EINVAL = 28;

const EPERM = 63;

const GL_ACTIVE_TEXTURE = 34016;

const GL_ARRAY_BUFFER = 34962;

const GL_ARRAY_BUFFER_BINDING = 34964;

const GL_BLEND = 3042;

const GL_CLAMP_TO_EDGE = 33071;

const GL_COLOR_ATTACHMENT0 = 36064;

const GL_COLOR_BUFFER_BIT = 16384;

const GL_CULL_FACE = 2884;

const GL_CURRENT_PROGRAM = 35725;

const GL_DEPTH_ATTACHMENT = 36096;

const GL_DEPTH_COMPONENT16 = 33189;

const GL_DEPTH_TEST = 2929;

const GL_DRAW_FRAMEBUFFER = 36009;

const GL_DYNAMIC_DRAW = 35048;

const GL_ELEMENT_ARRAY_BUFFER = 34963;

const GL_ELEMENT_ARRAY_BUFFER_BINDING = 34965;

const GL_FLOAT = 5126;

const GL_FRAGMENT_SHADER = 35632;

const GL_FRAMEBUFFER = 36160;

const GL_FRAMEBUFFER_BINDING = 36006;

const GL_INVALID_OPERATION = 1282;

const GL_MAX_TEMP_BUFFER_SIZE = 2097152;

const GL_MAX_VERTEX_ATTRIBS = 34921;

const GL_NEAREST = 9728;

const GL_NUM_TEMP_VERTEX_BUFFERS_PER_SIZE = 64;

const GL_READ_FRAMEBUFFER = 36008;

const GL_RENDERBUFFER = 36161;

const GL_RENDERBUFFER_BINDING = 36007;

const GL_RGBA = 6408;

const GL_SCISSOR_TEST = 3089;

const GL_STATIC_DRAW = 35044;

const GL_STENCIL_TEST = 2960;

const GL_TEXTURE0 = 33984;

const GL_TEXTURE_2D = 3553;

const GL_TEXTURE_BINDING_2D = 32873;

const GL_TEXTURE_MAG_FILTER = 10240;

const GL_TEXTURE_MIN_FILTER = 10241;

const GL_TEXTURE_WRAP_S = 10242;

const GL_TEXTURE_WRAP_T = 10243;

const GL_TRIANGLE_STRIP = 5;

const GL_UNSIGNED_BYTE = 5121;

const GL_VERTEX_ARRAY_BINDING = 34229;

const GL_VERTEX_ATTRIB_ARRAY_BUFFER_BINDING = 34975;

const GL_VERTEX_ATTRIB_ARRAY_ENABLED = 34338;

const GL_VERTEX_ATTRIB_ARRAY_NORMALIZED = 34922;

const GL_VERTEX_ATTRIB_ARRAY_POINTER = 34373;

const GL_VERTEX_ATTRIB_ARRAY_SIZE = 34339;

const GL_VERTEX_ATTRIB_ARRAY_STRIDE = 34340;

const GL_VERTEX_ATTRIB_ARRAY_TYPE = 34341;

const GL_VERTEX_SHADER = 35633;

var GLctx;

var getEmscriptenSupportedExtensions = ctx => {


  var supportedExtensions = [
  "EXT_color_buffer_float", "EXT_conservative_depth", "EXT_disjoint_timer_query_webgl2", "EXT_texture_norm16", "NV_shader_noperspective_interpolation", "WEBGL_clip_cull_distance",
  "EXT_clip_control", "EXT_color_buffer_half_float", "EXT_depth_clamp", "EXT_float_blend", "EXT_polygon_offset_clamp", "EXT_texture_compression_bptc", "EXT_texture_compression_rgtc", "EXT_texture_filter_anisotropic", "KHR_parallel_shader_compile", "OES_texture_float_linear", "WEBGL_blend_func_extended", "WEBGL_compressed_texture_astc", "WEBGL_compressed_texture_etc", "WEBGL_compressed_texture_etc1", "WEBGL_compressed_texture_s3tc", "WEBGL_compressed_texture_s3tc_srgb", "WEBGL_debug_renderer_info", "WEBGL_debug_shaders", "WEBGL_lose_context", "WEBGL_multi_draw", "WEBGL_polygon_mode" ];

  return ctx.getSupportedExtensions()?.filter(ext => supportedExtensions.includes(ext)) ?? [];
};

var registerPreMainLoop = f => {

  typeof MainLoop !== "undefined" && MainLoop.preMainLoop.push(f);
};

var webglBufferSubData = (target, offset, size, data, src = (growMemViews(), HEAPU8)) => {
  GLctx.bufferSubData(target, offset, src.subarray(data, data + size));
};

var webgl_enable_EXT_clip_control = ctx => !!(ctx.extClipControl = ctx.getExtension("EXT_clip_control"));

var webgl_enable_EXT_polygon_offset_clamp = ctx => !!(ctx.extPolygonOffsetClamp = ctx.getExtension("EXT_polygon_offset_clamp"));

var webgl_enable_WEBGL_draw_instanced_base_vertex_base_instance = ctx =>
!!(ctx.dibvbi = ctx.getExtension("WEBGL_draw_instanced_base_vertex_base_instance"));

var webgl_enable_WEBGL_multi_draw = ctx =>
!!(ctx.multiDrawWebgl = ctx.getExtension("WEBGL_multi_draw"));

var webgl_enable_WEBGL_multi_draw_instanced_base_vertex_base_instance = ctx => !!(ctx.mdibvbi = ctx.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance"));

var webgl_enable_WEBGL_polygon_mode = ctx => !!(ctx.webglPolygonMode = ctx.getExtension("WEBGL_polygon_mode"));

var GL = {
  counter: 1,
  buffers: [],
  mappedBuffers: {},
  programs: [],
  framebuffers: [],
  renderbuffers: [],
  textures: [],
  shaders: [],
  vaos: [],
  contexts: {},
  offscreenCanvases: {},
  queries: [],
  samplers: [],
  transformFeedbacks: [],
  syncs: [],
  byteSizeByTypeRoot: 5120,
  byteSizeByType: [ 1, 1, 2, 2, 4, 4, 4, 2, 3, 4, 8 ],
  stringCache: {},
  stringiCache: {},
  unpackAlignment: 4,
  unpackRowLength: 0,
  packRowLength: 0,
  recordError: errorCode => {
    if (!GL.lastError) {
      GL.lastError = errorCode;
    }
  },
  getNewId: table => {
    var ret = GL.counter++;
    for (var i = table.length; i < ret; i++) {
      table[i] = null;
    }


    while (table[ret]) {
      ret = GL.counter++;
    }
    return ret;
  },
  genObject: (n, buffers, createFunction, objectTable) => {
    for (var i = 0; i < n; i++) {
      var buffer = GLctx[createFunction]();
      var id = buffer && GL.getNewId(objectTable);
      if (buffer) {
        buffer.name = id;
        objectTable[id] = buffer;
      } else {
        GL.recordError(GL_INVALID_OPERATION);
      }
      (growMemViews(), HEAP32)[(((buffers) + (i * 4)) / 4)] = id;
    }
  },
  log2ceilLookup: i => 32 - Math.clz32(i ? i - 1 : 0),
  generateTempBuffers: (quads, context) => {
    var largestIndex = GL.log2ceilLookup(GL_MAX_TEMP_BUFFER_SIZE);
    context.tempVertexBufferCounters1 = [];
    context.tempVertexBufferCounters2 = [];
    context.tempVertexBufferCounters1.length = context.tempVertexBufferCounters2.length = largestIndex + 1;
    context.tempVertexBuffers1 = [];
    context.tempVertexBuffers2 = [];
    context.tempVertexBuffers1.length = context.tempVertexBuffers2.length = largestIndex + 1;
    context.tempIndexBuffers = [];
    context.tempIndexBuffers.length = largestIndex + 1;
    for (var i = 0; i <= largestIndex; ++i) {
      context.tempIndexBuffers[i] = null;

      context.tempVertexBufferCounters1[i] = context.tempVertexBufferCounters2[i] = 0;
      var ringbufferLength = GL_NUM_TEMP_VERTEX_BUFFERS_PER_SIZE;
      context.tempVertexBuffers1[i] = [];
      context.tempVertexBuffers2[i] = [];
      var ringbuffer1 = context.tempVertexBuffers1[i];
      var ringbuffer2 = context.tempVertexBuffers2[i];
      ringbuffer1.length = ringbuffer2.length = ringbufferLength;
      for (var j = 0; j < ringbufferLength; ++j) {
        ringbuffer1[j] = ringbuffer2[j] = null;
      }
    }
    if (quads) {

      context.tempQuadIndexBuffer = GLctx.createBuffer();
      context.GLctx.bindBuffer(GL_ELEMENT_ARRAY_BUFFER, context.tempQuadIndexBuffer);
      var numIndexes = GL_MAX_TEMP_BUFFER_SIZE >> 1;
      var quadIndexes = new Uint16Array(numIndexes);
      var i = 0, v = 0;
      while (1) {
        quadIndexes[i++] = v;
        if (i >= numIndexes) break;
        quadIndexes[i++] = v + 1;
        if (i >= numIndexes) break;
        quadIndexes[i++] = v + 2;
        if (i >= numIndexes) break;
        quadIndexes[i++] = v;
        if (i >= numIndexes) break;
        quadIndexes[i++] = v + 2;
        if (i >= numIndexes) break;
        quadIndexes[i++] = v + 3;
        if (i >= numIndexes) break;
        v += 4;
      }
      context.GLctx.bufferData(GL_ELEMENT_ARRAY_BUFFER, quadIndexes, GL_STATIC_DRAW);
      context.GLctx.bindBuffer(GL_ELEMENT_ARRAY_BUFFER, null);
    }
  },
  getTempVertexBuffer: sizeBytes => {
    var idx = GL.log2ceilLookup(sizeBytes);
    var ringbuffer = GL.currentContext.tempVertexBuffers1[idx];
    var nextFreeBufferIndex = GL.currentContext.tempVertexBufferCounters1[idx];
    GL.currentContext.tempVertexBufferCounters1[idx] = (GL.currentContext.tempVertexBufferCounters1[idx] + 1) & (GL_NUM_TEMP_VERTEX_BUFFERS_PER_SIZE - 1);
    var vbo = ringbuffer[nextFreeBufferIndex];
    if (vbo) {
      return vbo;
    }
    var prevVBO = GLctx.getParameter(GL_ARRAY_BUFFER_BINDING);
    ringbuffer[nextFreeBufferIndex] = GLctx.createBuffer();
    GLctx.bindBuffer(GL_ARRAY_BUFFER, ringbuffer[nextFreeBufferIndex]);
    GLctx.bufferData(GL_ARRAY_BUFFER, 1 << idx, GL_DYNAMIC_DRAW);
    GLctx.bindBuffer(GL_ARRAY_BUFFER, prevVBO);
    return ringbuffer[nextFreeBufferIndex];
  },
  getTempIndexBuffer: sizeBytes => {
    var idx = GL.log2ceilLookup(sizeBytes);
    var ibo = GL.currentContext.tempIndexBuffers[idx];
    if (ibo) {
      return ibo;
    }
    var prevIBO = GLctx.getParameter(GL_ELEMENT_ARRAY_BUFFER_BINDING);
    GL.currentContext.tempIndexBuffers[idx] = GLctx.createBuffer();
    GLctx.bindBuffer(GL_ELEMENT_ARRAY_BUFFER, GL.currentContext.tempIndexBuffers[idx]);
    GLctx.bufferData(GL_ELEMENT_ARRAY_BUFFER, 1 << idx, GL_DYNAMIC_DRAW);
    GLctx.bindBuffer(GL_ELEMENT_ARRAY_BUFFER, prevIBO);
    return GL.currentContext.tempIndexBuffers[idx];
  },
  newRenderingFrameStarted: () => {
    if (!GL.currentContext) {
      return;
    }
    var vb = GL.currentContext.tempVertexBuffers1;
    GL.currentContext.tempVertexBuffers1 = GL.currentContext.tempVertexBuffers2;
    GL.currentContext.tempVertexBuffers2 = vb;
    vb = GL.currentContext.tempVertexBufferCounters1;
    GL.currentContext.tempVertexBufferCounters1 = GL.currentContext.tempVertexBufferCounters2;
    GL.currentContext.tempVertexBufferCounters2 = vb;
    var largestIndex = GL.log2ceilLookup(GL_MAX_TEMP_BUFFER_SIZE);
    for (var i = 0; i <= largestIndex; ++i) {
      GL.currentContext.tempVertexBufferCounters1[i] = 0;
    }
  },
  getSource: (shader, count, string, length) => {
    var source = "";
    for (var i = 0; i < count; ++i) {
      var len = length ? Number((growMemViews(), HEAPU64)[(((length) + (i * 8)) / 8)]) : undefined;
      source += UTF8ToString(Number((growMemViews(), HEAPU64)[(((string) + (i * 8)) / 8)]), len);
    }
    return source;
  },
  calcBufLength: (size, type, stride, count) => {
    if (stride > 0) {
      return count * stride;
    }
    var typeSize = GL.byteSizeByType[type - GL.byteSizeByTypeRoot];
    return size * typeSize * count;
  },
  preDrawHandleClientVertexAttribBindings: count => {
    GL.resetBufferBinding = false;


    for (var i = 0; i < GL.currentContext.maxVertexAttribs; ++i) {
      var cb = GL.currentContext.clientBuffers[i];
      if (!cb.clientside || !cb.enabled) continue;
      GL.resetBufferBinding = true;
      var size = GL.calcBufLength(cb.size, cb.type, cb.stride, count);
      var buf = GL.getTempVertexBuffer(size);
      GLctx.bindBuffer(GL_ARRAY_BUFFER, buf);
      webglBufferSubData(GL_ARRAY_BUFFER, 0, size, cb.ptr);
      cb.vertexAttribPointerAdaptor.call(GLctx, i, cb.size, cb.type, cb.normalized, cb.stride, 0);
    }
  },
  postDrawHandleClientVertexAttribBindings: () => {
    if (GL.resetBufferBinding) {
      GLctx.bindBuffer(GL_ARRAY_BUFFER, GL.buffers[GLctx.currentArrayBufferBinding]);
    }
  },
  createContext: (  canvas, webGLContextAttributes) => {



    if (webGLContextAttributes.renderViaOffscreenBackBuffer) webGLContextAttributes["preserveDrawingBuffer"] = true;
    var ctx = canvas.getContext("webgl2", webGLContextAttributes);
    if (!ctx) return 0;
    var handle = GL.registerContext(ctx, webGLContextAttributes);
    return handle;
  },
  enableOffscreenFramebufferAttributes: webGLContextAttributes => {
    webGLContextAttributes.renderViaOffscreenBackBuffer = true;
    webGLContextAttributes.preserveDrawingBuffer = true;
  },
  createOffscreenFramebuffer: context => {
    var gl = context.GLctx;

    var fbo = gl.createFramebuffer();
    gl.bindFramebuffer(GL_FRAMEBUFFER, fbo);
    context.defaultFbo = fbo;
    context.defaultFboForbidBlitFramebuffer = false;
    if (gl.getContextAttributes().antialias) {
      context.defaultFboForbidBlitFramebuffer = true;
    }

    context.defaultColorTarget = gl.createTexture();
    context.defaultDepthTarget = gl.createRenderbuffer();

    GL.resizeOffscreenFramebuffer(context);
    gl.bindTexture(GL_TEXTURE_2D, context.defaultColorTarget);
    gl.texParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    gl.texParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_NEAREST);
    gl.texParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    gl.texParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    gl.texImage2D(GL_TEXTURE_2D, 0, GL_RGBA, gl.canvas.width, gl.canvas.height, 0, GL_RGBA, GL_UNSIGNED_BYTE, null);
    gl.framebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, context.defaultColorTarget, 0);
    gl.bindTexture(GL_TEXTURE_2D, null);

    var depthTarget = gl.createRenderbuffer();
    gl.bindRenderbuffer(GL_RENDERBUFFER, context.defaultDepthTarget);
    gl.renderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT16, gl.canvas.width, gl.canvas.height);
    gl.framebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, context.defaultDepthTarget);
    gl.bindRenderbuffer(GL_RENDERBUFFER, null);

    var vertices = [ -1, -1, -1, 1, 1, -1, 1, 1 ];
    var vb = gl.createBuffer();
    gl.bindBuffer(GL_ARRAY_BUFFER, vb);
    gl.bufferData(GL_ARRAY_BUFFER, new Float32Array(vertices), GL_STATIC_DRAW);
    gl.bindBuffer(GL_ARRAY_BUFFER, null);
    context.blitVB = vb;
    var vsCode = "attribute vec2 pos;" + "varying lowp vec2 tex;" + "void main() { tex = pos * 0.5 + vec2(0.5,0.5); gl_Position = vec4(pos, 0.0, 1.0); }";
    var vs = gl.createShader(GL_VERTEX_SHADER);
    gl.shaderSource(vs, vsCode);
    gl.compileShader(vs);
    var fsCode = "varying lowp vec2 tex;" + "uniform sampler2D sampler;" + "void main() { gl_FragColor = texture2D(sampler, tex); }";
    var fs = gl.createShader(GL_FRAGMENT_SHADER);
    gl.shaderSource(fs, fsCode);
    gl.compileShader(fs);
    var blitProgram = gl.createProgram();
    gl.attachShader(blitProgram, vs);
    gl.attachShader(blitProgram, fs);
    gl.linkProgram(blitProgram);
    context.blitProgram = blitProgram;
    context.blitPosLoc = gl.getAttribLocation(blitProgram, "pos");
    gl.useProgram(blitProgram);
    gl.uniform1i(gl.getUniformLocation(blitProgram, "sampler"), 0);
    gl.useProgram(null);
    if (gl.createVertexArray) {
      context.defaultVao = gl.createVertexArray();
      gl.bindVertexArray(context.defaultVao);
      gl.enableVertexAttribArray(context.blitPosLoc);
      gl.bindVertexArray(null);
    }
  },
  resizeOffscreenFramebuffer: context => {
    var gl = context.GLctx;

    if (context.defaultColorTarget) {
      var prevTextureBinding = gl.getParameter(GL_TEXTURE_BINDING_2D);
      gl.bindTexture(GL_TEXTURE_2D, context.defaultColorTarget);
      gl.texImage2D(GL_TEXTURE_2D, 0, GL_RGBA, gl.drawingBufferWidth, gl.drawingBufferHeight, 0, GL_RGBA, GL_UNSIGNED_BYTE, null);
      gl.bindTexture(GL_TEXTURE_2D, prevTextureBinding);
    }

    if (context.defaultDepthTarget) {
      var prevRenderBufferBinding = gl.getParameter(GL_RENDERBUFFER_BINDING);
      gl.bindRenderbuffer(GL_RENDERBUFFER, context.defaultDepthTarget);
      gl.renderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT16, gl.drawingBufferWidth, gl.drawingBufferHeight);

      gl.bindRenderbuffer(GL_RENDERBUFFER, prevRenderBufferBinding);
    }
  },
  blitOffscreenFramebuffer: context => {
    var gl = context.GLctx;
    var prevScissorTest = gl.getParameter(GL_SCISSOR_TEST);
    if (prevScissorTest) gl.disable(GL_SCISSOR_TEST);
    var prevFbo = gl.getParameter(GL_FRAMEBUFFER_BINDING);
    if (gl.blitFramebuffer && !context.defaultFboForbidBlitFramebuffer) {
      gl.bindFramebuffer(GL_READ_FRAMEBUFFER, context.defaultFbo);
      gl.bindFramebuffer(GL_DRAW_FRAMEBUFFER, null);
      gl.blitFramebuffer(0, 0, gl.canvas.width, gl.canvas.height, 0, 0, gl.canvas.width, gl.canvas.height, GL_COLOR_BUFFER_BIT, GL_NEAREST);
    } else {
      gl.bindFramebuffer(GL_FRAMEBUFFER, null);
      var prevProgram = gl.getParameter(GL_CURRENT_PROGRAM);
      gl.useProgram(context.blitProgram);




      if (!gl.isProgram(prevProgram)) prevProgram = null;
      var prevVB = gl.getParameter(GL_ARRAY_BUFFER_BINDING);
      gl.bindBuffer(GL_ARRAY_BUFFER, context.blitVB);
      var prevActiveTexture = gl.getParameter(GL_ACTIVE_TEXTURE);
      gl.activeTexture(GL_TEXTURE0);
      var prevTextureBinding = gl.getParameter(GL_TEXTURE_BINDING_2D);
      gl.bindTexture(GL_TEXTURE_2D, context.defaultColorTarget);
      var prevBlend = gl.getParameter(GL_BLEND);
      if (prevBlend) gl.disable(GL_BLEND);
      var prevCullFace = gl.getParameter(GL_CULL_FACE);
      if (prevCullFace) gl.disable(GL_CULL_FACE);
      var prevDepthTest = gl.getParameter(GL_DEPTH_TEST);
      if (prevDepthTest) gl.disable(GL_DEPTH_TEST);
      var prevStencilTest = gl.getParameter(GL_STENCIL_TEST);
      if (prevStencilTest) gl.disable(GL_STENCIL_TEST);
      function draw() {
        gl.vertexAttribPointer(context.blitPosLoc, 2, GL_FLOAT, false, 0, 0);
        gl.drawArrays(GL_TRIANGLE_STRIP, 0, 4);
      }
      if (context.defaultVao) {

        var prevVAO = gl.getParameter(GL_VERTEX_ARRAY_BINDING);
        gl.bindVertexArray(context.defaultVao);
        draw();
        gl.bindVertexArray(prevVAO);
      } else {
        var prevVertexAttribPointer = {
          buffer: gl.getVertexAttrib(context.blitPosLoc, GL_VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
          size: gl.getVertexAttrib(context.blitPosLoc, GL_VERTEX_ATTRIB_ARRAY_SIZE),
          stride: gl.getVertexAttrib(context.blitPosLoc, GL_VERTEX_ATTRIB_ARRAY_STRIDE),
          type: gl.getVertexAttrib(context.blitPosLoc, GL_VERTEX_ATTRIB_ARRAY_TYPE),
          normalized: gl.getVertexAttrib(context.blitPosLoc, GL_VERTEX_ATTRIB_ARRAY_NORMALIZED),
          pointer: gl.getVertexAttribOffset(context.blitPosLoc, GL_VERTEX_ATTRIB_ARRAY_POINTER)
        };
        var maxVertexAttribs = gl.getParameter(GL_MAX_VERTEX_ATTRIBS);
        var prevVertexAttribEnables = [];
        for (var i = 0; i < maxVertexAttribs; ++i) {
          var prevEnabled = gl.getVertexAttrib(i, GL_VERTEX_ATTRIB_ARRAY_ENABLED);
          var wantEnabled = i == context.blitPosLoc;
          if (prevEnabled && !wantEnabled) {
            gl.disableVertexAttribArray(i);
          }
          if (!prevEnabled && wantEnabled) {
            gl.enableVertexAttribArray(i);
          }
          prevVertexAttribEnables[i] = prevEnabled;
        }
        draw();
        for (var i = 0; i < maxVertexAttribs; ++i) {
          var prevEnabled = prevVertexAttribEnables[i];
          var nowEnabled = i == context.blitPosLoc;
          if (prevEnabled && !nowEnabled) {
            gl.enableVertexAttribArray(i);
          }
          if (!prevEnabled && nowEnabled) {
            gl.disableVertexAttribArray(i);
          }
        }
        gl.bindBuffer(GL_ARRAY_BUFFER, prevVertexAttribPointer.buffer);
        gl.vertexAttribPointer(context.blitPosLoc, prevVertexAttribPointer.size, prevVertexAttribPointer.type, prevVertexAttribPointer.normalized, prevVertexAttribPointer.stride, prevVertexAttribPointer.offset);
      }
      if (prevStencilTest) gl.enable(GL_STENCIL_TEST);
      if (prevDepthTest) gl.enable(GL_DEPTH_TEST);
      if (prevCullFace) gl.enable(GL_CULL_FACE);
      if (prevBlend) gl.enable(GL_BLEND);
      gl.bindTexture(GL_TEXTURE_2D, prevTextureBinding);
      gl.activeTexture(prevActiveTexture);
      gl.bindBuffer(GL_ARRAY_BUFFER, prevVB);
      gl.useProgram(prevProgram);
    }
    gl.bindFramebuffer(GL_FRAMEBUFFER, prevFbo);
    if (prevScissorTest) gl.enable(GL_SCISSOR_TEST);
  },
  registerContext: (ctx, webGLContextAttributes) => {


    var handle = _malloc(16);
    (growMemViews(), HEAPU64)[(((handle) + (8)) / 8)] = BigInt(_pthread_self());

    var context = {
      handle,
      attributes: webGLContextAttributes,
      version: webGLContextAttributes.majorVersion,
      GLctx: ctx
    };


    if (ctx.canvas) ctx.canvas.GLctxObject = context;
    GL.contexts[handle] = context;
    if (typeof webGLContextAttributes.enableExtensionsByDefault === "undefined" || webGLContextAttributes.enableExtensionsByDefault) {
      GL.initExtensions(context);
    }
    context.maxVertexAttribs = context.GLctx.getParameter(GL_MAX_VERTEX_ATTRIBS);
    context.clientBuffers = [];
    for (var i = 0; i < context.maxVertexAttribs; i++) {
      context.clientBuffers[i] = {
        enabled: false,
        clientside: false,
        size: 0,
        type: 0,
        normalized: 0,
        stride: 0,
        ptr: 0,
        vertexAttribPointerAdaptor: null
      };
    }
    GL.generateTempBuffers(false, context);
    if (webGLContextAttributes.renderViaOffscreenBackBuffer) GL.createOffscreenFramebuffer(context);
    return handle;
  },
  makeContextCurrent: contextHandle => {

    GL.currentContext = GL.contexts[contextHandle];

    Module["ctx"] = GLctx = GL.currentContext?.GLctx;
    return !(contextHandle && !GLctx);
  },
  getContext: contextHandle => GL.contexts[contextHandle],
  deleteContext: contextHandle => {
    if (GL.currentContext === GL.contexts[contextHandle]) {
      GL.currentContext = null;
    }
    if (typeof JSEvents === "object") {


      JSEvents.removeAllHandlersOnTarget(GL.contexts[contextHandle].GLctx.canvas);
    }


    if (GL.contexts[contextHandle]?.GLctx.canvas) {
      GL.contexts[contextHandle].GLctx.canvas.GLctxObject = undefined;
    }
    _free(GL.contexts[contextHandle].handle);
    GL.contexts[contextHandle] = null;
  },
  initExtensions: context => {


    context ||= GL.currentContext;
    if (context.initExtensionsDone) return;
    context.initExtensionsDone = true;
    var gl = context.GLctx;



    webgl_enable_WEBGL_multi_draw(gl);
    webgl_enable_EXT_polygon_offset_clamp(gl);
    webgl_enable_EXT_clip_control(gl);
    webgl_enable_WEBGL_polygon_mode(gl);

    webgl_enable_WEBGL_draw_instanced_base_vertex_base_instance(gl);
    webgl_enable_WEBGL_multi_draw_instanced_base_vertex_base_instance(gl);



    if (context.version >= 2) {
      gl.disjointTimerQueryExt = gl.getExtension("EXT_disjoint_timer_query_webgl2");
    }



    if (context.version < 2 || !gl.disjointTimerQueryExt) {
      gl.disjointTimerQueryExt = gl.getExtension("EXT_disjoint_timer_query");
    }
    for (var ext of getEmscriptenSupportedExtensions(gl)) {


      if (!ext.includes("lose_context") && !ext.includes("debug")) {

        gl.getExtension(ext);
      }
    }
  }
};

const MAX_PTR = 0x10000000000000000;

function pthreadCreateProxied(pthread_ptr, attr, startRoutine, arg) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(2, 0, 1, pthread_ptr, attr, startRoutine, arg);
  return ___pthread_create_js(pthread_ptr, attr, startRoutine, arg);
}

var _emscripten_has_threading_support = () => !!globalThis.SharedArrayBuffer;

function ___pthread_create_js(pthread_ptr, attr, startRoutine, arg) {
  pthread_ptr = bigintToI53Checked(pthread_ptr);
  attr = bigintToI53Checked(attr);
  startRoutine = bigintToI53Checked(startRoutine);
  arg = bigintToI53Checked(arg);
  if (!_emscripten_has_threading_support()) {
    return EAGAIN;
  }

  var transferList = [];
  var error = 0;



  var transferredCanvasNames = attr ? Number((growMemViews(), HEAPU64)[(((attr) + (80)) / 8)]) : 0;



  if (transferredCanvasNames == MAX_PTR) {
    transferredCanvasNames = "#canvas";
  } else {
    transferredCanvasNames = UTF8ToString(transferredCanvasNames).trim();
  }
  transferredCanvasNames = transferredCanvasNames ? transferredCanvasNames.split(",") : [];
  var offscreenCanvases = {};

  var moduleCanvasId = Module["canvas"]?.id ?? "";

  for (var name of transferredCanvasNames) {
    name = name.trim();
    var offscreenCanvasInfo;
    try {
      if (name == "#canvas") {
        if (!Module["canvas"]) {
          err(`pthread_create: could not find canvas with ID "${name}" to transfer to thread!`);
          error = EINVAL;
          break;
        }
        name = Module["canvas"].id;
      }
      if (GL.offscreenCanvases[name]) {
        offscreenCanvasInfo = GL.offscreenCanvases[name];
        GL.offscreenCanvases[name] = null;

        if (Module["canvas"] instanceof OffscreenCanvas && name === Module["canvas"].id) Module["canvas"] = null;
      } else if (!ENVIRONMENT_IS_PTHREAD) {
        var canvas = (Module["canvas"] && Module["canvas"].id === name) ? Module["canvas"] : document.querySelector(name);
        if (!canvas) {
          err(`pthread_create: could not find canvas with ID "${name}" to transfer to thread!`);
          error = EINVAL;
          break;
        }
        if (canvas.controlTransferredOffscreen) {
          err(`pthread_create: cannot transfer canvas with ID "${name}" to thread, since the current thread does not have control over it!`);
          error = EPERM;

          break;
        }
        if (canvas.transferControlToOffscreen) {


          if (!canvas.canvasSharedPtr) {
            canvas.canvasSharedPtr = _malloc(16);
            (growMemViews(), HEAP32)[((canvas.canvasSharedPtr) / 4)] = canvas.width;
            (growMemViews(), HEAP32)[(((canvas.canvasSharedPtr) + (4)) / 4)] = canvas.height;
            (growMemViews(), HEAPU64)[(((canvas.canvasSharedPtr) + (8)) / 8)] = 0n;
          }
          offscreenCanvasInfo = {
            offscreenCanvas: canvas.transferControlToOffscreen(),
            canvasSharedPtr: canvas.canvasSharedPtr,
            id: canvas.id
          };






          canvas.controlTransferredOffscreen = true;
        } else {
          err(`pthread_create: cannot transfer control of canvas "${name}" to pthread, because current browser does not support OffscreenCanvas!`);
        }
      }
      if (offscreenCanvasInfo) {
        transferList.push(offscreenCanvasInfo.offscreenCanvas);
        offscreenCanvases[offscreenCanvasInfo.id] = offscreenCanvasInfo;
      }
    } catch (e) {
      err(`pthread_create: failed to transfer control of canvas "${name}" to OffscreenCanvas! Error: ${e}`);
      return EINVAL;
    }
  }



  if (ENVIRONMENT_IS_PTHREAD && (!transferList.length || error)) {
    return pthreadCreateProxied(pthread_ptr, attr, startRoutine, arg);
  }


  if (error) return error;


  for (var canvas of Object.values(offscreenCanvases)) {

    (growMemViews(), HEAPU64)[(((canvas.canvasSharedPtr) + (8)) / 8)] = BigInt(pthread_ptr);
  }
  var threadParams = {
    startRoutine,
    pthread_ptr,
    arg,
    moduleCanvasId,
    offscreenCanvases,
    transferList
  };
  if (ENVIRONMENT_IS_PTHREAD) {



    threadParams.cmd = CMD_SPAWN_THREAD;
    postMessage(threadParams, transferList);


    return 0;
  }


  return spawnThread(threadParams);
}

const EACCES = 2;

const EBADF = 8;

const EBUSY = 10;

const EEXIST = 20;

const EFBIG = 22;

const EIO = 29;

const EISDIR = 31;

const ELOOP = 32;

const EMFILE = 33;

const EMLINK = 34;

const ENODEV = 43;

const ENOENT = 44;

const ENOMEM = 48;

const ENOSYS = 52;

const ENOTDIR = 54;

const ENOTEMPTY = 55;

const ENOTTY = 59;

const ESPIPE = 70;

const EXDEV = 75;

const FS_MAX_OPEN_FDS = 4096;

var FS_createDataFile = (...args) => FS.createDataFile(...args);

var preloadPlugins = [];

var FS_handledByPreloadPlugin = async (byteArray, fullname) => {

  if (typeof Browser !== "undefined") Browser.init();
  for (var plugin of preloadPlugins) {
    if (plugin["canHandle"](fullname)) {
      return plugin["handle"](byteArray, fullname);
    }
  }


  return byteArray;
};

var PATH = {
  isAbs: path => path.charAt(0) === "/",
  splitPath: filename => {
    var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
    return splitPathRe.exec(filename).slice(1);
  },
  normalizeArray: (parts, allowAboveRoot) => {

    var up = 0;
    for (var i = parts.length - 1; i >= 0; i--) {
      var last = parts[i];
      if (last === ".") {
        parts.splice(i, 1);
      } else if (last === "..") {
        parts.splice(i, 1);
        up++;
      } else if (up) {
        parts.splice(i, 1);
        up--;
      }
    }

    if (allowAboveRoot) {
      for (;up; up--) {
        parts.unshift("..");
      }
    }
    return parts;
  },
  normalize: path => {
    var isAbsolute = PATH.isAbs(path), trailingSlash = path.slice(-1) === "/";

    path = PATH.normalizeArray(path.split("/").filter(p => !!p), !isAbsolute).join("/");
    if (!path && !isAbsolute) {
      path = ".";
    }
    if (path && trailingSlash) {
      path += "/";
    }
    return (isAbsolute ? "/" : "") + path;
  },
  dirname: path => {
    var result = PATH.splitPath(path), root = result[0], dir = result[1];
    if (!root && !dir) {

      return ".";
    }
    if (dir) {

      dir = dir.slice(0, -1);
    }
    return root + dir;
  },
  basename: path => path && path.match(/([^\/]+|\/)\/*$/)[1],
  join: (...paths) => PATH.normalize(paths.join("/")),
  join2: (l, r) => PATH.normalize(l + "/" + r)
};

var PATH_FS = {
  resolve: (...args) => {
    var resolvedPath = "", resolvedAbsolute = false;
    for (var i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
      var path = (i >= 0) ? args[i] : FS.cwd();

      if (typeof path !== "string") {
        throw new TypeError("Arguments to path.resolve must be strings");
      } else if (!path) {
        return "";
      }
      resolvedPath = path + "/" + resolvedPath;
      resolvedAbsolute = PATH.isAbs(path);
    }


    resolvedPath = PATH.normalizeArray(resolvedPath.split("/").filter(p => !!p), !resolvedAbsolute).join("/");
    return ((resolvedAbsolute ? "/" : "") + resolvedPath) || ".";
  },
  relative: (from, to) => {
    from = PATH_FS.resolve(from).slice(1);
    to = PATH_FS.resolve(to).slice(1);
    function trim(arr) {
      var start = 0;
      for (;start < arr.length; start++) {
        if (arr[start] !== "") break;
      }
      var end = arr.length - 1;
      for (;end >= 0; end--) {
        if (arr[end] !== "") break;
      }
      if (start > end) return [];
      return arr.slice(start, end - start + 1);
    }
    var fromParts = trim(from.split("/"));
    var toParts = trim(to.split("/"));
    var length = Math.min(fromParts.length, toParts.length);
    var samePartsLength = length;
    for (var i = 0; i < length; i++) {
      if (fromParts[i] !== toParts[i]) {
        samePartsLength = i;
        break;
      }
    }
    var outputParts = [];
    for (var i = samePartsLength; i < fromParts.length; i++) {
      outputParts.push("..");
    }
    outputParts = outputParts.concat(toParts.slice(samePartsLength));
    return outputParts.join("/");
  }
};

var asyncLoad = async url => {
  var arrayBuffer = await readAsync(url);
  return new Uint8Array(arrayBuffer);
};

var getUniqueRunDependency = id => id;

var FS_preloadFile = async (parent, name, url, canRead = undefined, canWrite = undefined, dontCreateFile = undefined, canOwn = undefined, preFinish = undefined) => {


  var fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
  var dep = getUniqueRunDependency(`cp ${fullname}`);

  addRunDependency(dep);
  try {
    var byteArray = url;
    if (typeof url === "string") {
      byteArray = await asyncLoad(url);
    }
    byteArray = await FS_handledByPreloadPlugin(byteArray, fullname);
    preFinish?.();
    if (!dontCreateFile) {
      FS_createDataFile(parent, name, byteArray, canRead, canWrite, canOwn);
    }
  } finally {
    removeRunDependency(dep);
  }
};

var FS_createPreloadedFile = (parent, name, url, canRead = undefined, canWrite = undefined, onload = undefined, onerror = undefined, dontCreateFile = undefined, canOwn = undefined, preFinish = undefined) => {
  FS_preloadFile(parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish).then(onload).catch(onerror);
};

var lengthBytesUTF8 = str => {
  var len = 0;
  for (var i = 0; i < str.length; ++i) {
    var u = str.codePointAt(i);
    if (u <= 127) {
      len++;
    } else if (u <= 2047) {
      len += 2;
    } else if (u <= 65535) {
      len += 3;
    } else {
      len += 4;


      i++;
    }
  }
  return len;
};

var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {


  if (!(maxBytesToWrite > 0)) return 0;
  var startIdx = outIdx;
  var endIdx = outIdx + maxBytesToWrite - 1;

  for (var i = 0; i < str.length; ++i) {



    var u = str.codePointAt(i);
    if (u <= 127) {
      if (outIdx >= endIdx) break;
      heap[outIdx++] = u;
    } else if (u <= 2047) {
      if (outIdx + 1 >= endIdx) break;
      heap[outIdx++] = 192 | (u >> 6);
      heap[outIdx++] = 128 | (u & 63);
    } else if (u <= 65535) {
      if (outIdx + 2 >= endIdx) break;
      heap[outIdx++] = 224 | (u >> 12);
      heap[outIdx++] = 128 | ((u >> 6) & 63);
      heap[outIdx++] = 128 | (u & 63);
    } else {
      if (outIdx + 3 >= endIdx) break;
      heap[outIdx++] = 240 | (u >> 18);
      heap[outIdx++] = 128 | ((u >> 12) & 63);
      heap[outIdx++] = 128 | ((u >> 6) & 63);
      heap[outIdx++] = 128 | (u & 63);


      i++;
    }
  }

  heap[outIdx] = 0;
  return outIdx - startIdx;
};

  var intArrayFromString = (stringy, dontAddNull, length) => {
  var len = length > 0 ? length : lengthBytesUTF8(stringy) + 1;
  var u8array = new Array(len);
  var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
  if (dontAddNull) u8array.length = numBytesWritten;
  return u8array;
};

var FS_fileDataToTypedArray = data => {
  if (typeof data === "string") {
    data = intArrayFromString(data, true);
  }
  if (!data.subarray) {
    data = new Uint8Array(data);
  }
  return data;
};

const S_IRUGO = 292;

const S_IWUGO = 146;

const S_IXUGO = 73;

var FS_getMode = (canRead, canWrite) => {
  var mode = 0;
  if (canRead) mode |= S_IRUGO | S_IXUGO;
  if (canWrite) mode |= S_IWUGO;
  return mode;
};

const O_APPEND = 1024;

const O_CREAT = 64;

const O_RDONLY = 0;

const O_RDWR = 2;

const O_TRUNC = 512;

const O_WRONLY = 1;

var FS_modeStringToFlags = str => {
  if (typeof str !== "string") return str;
  var flagModes = {
    "r": O_RDONLY,
    "r+": O_RDWR,
    "w": O_TRUNC | O_CREAT | O_WRONLY,
    "w+": O_TRUNC | O_CREAT | O_RDWR,
    "a": O_APPEND | O_CREAT | O_WRONLY,
    "a+": O_APPEND | O_CREAT | O_RDWR
  };
  var flags = flagModes[str];
  if (typeof flags === "undefined") {
    throw new Error(`Unknown file open mode: ${str}`);
  }
  return flags;
};

const IDBFS_DB_STORE_NAME = "FILE_DATA";

const IDBFS_DB_VERSION = 21;

const MAP_PRIVATE = 2;

const SEEK_CUR = 1;

const SEEK_END = 2;

const S_IFDIR = 16384;

const S_IFLNK = 40960;

const S_IRWXUGO = 511;

var mmapAlloc = size => {
  abort();
};

var MEMFS = {
  ops_table: null,
  mount(mount) {
    return MEMFS.createNode(null, "/", S_IFDIR | S_IRWXUGO, 0);
  },
  createNode(parent, name, mode, dev = undefined) {
    if (FS.isBlkdev(mode) || FS.isFIFO(mode)) {

      throw new FS.ErrnoError(EPERM);
    }
    MEMFS.ops_table ||= {
      dir: {
        node: {
          getattr: MEMFS.node_ops.getattr,
          setattr: MEMFS.node_ops.setattr,
          lookup: MEMFS.node_ops.lookup,
          mknod: MEMFS.node_ops.mknod,
          rename: MEMFS.node_ops.rename,
          unlink: MEMFS.node_ops.unlink,
          rmdir: MEMFS.node_ops.rmdir,
          readdir: MEMFS.node_ops.readdir,
          symlink: MEMFS.node_ops.symlink
        },
        stream: {
          llseek: MEMFS.stream_ops.llseek
        }
      },
      file: {
        node: {
          getattr: MEMFS.node_ops.getattr,
          setattr: MEMFS.node_ops.setattr
        },
        stream: {
          llseek: MEMFS.stream_ops.llseek,
          read: MEMFS.stream_ops.read,
          write: MEMFS.stream_ops.write,
          mmap: MEMFS.stream_ops.mmap,
          msync: MEMFS.stream_ops.msync
        }
      },
      link: {
        node: {
          getattr: MEMFS.node_ops.getattr,
          setattr: MEMFS.node_ops.setattr,
          readlink: MEMFS.node_ops.readlink
        },
        stream: {}
      },
      chrdev: {
        node: {
          getattr: MEMFS.node_ops.getattr,
          setattr: MEMFS.node_ops.setattr
        },
        stream: FS.chrdev_stream_ops
      }
    };
    var node = FS.createNode(parent, name, mode, dev);
    if (FS.isDir(node.mode)) {
      node.node_ops = MEMFS.ops_table.dir.node;
      node.stream_ops = MEMFS.ops_table.dir.stream;
      node.contents = {};
    } else if (FS.isFile(node.mode)) {
      node.node_ops = MEMFS.ops_table.file.node;
      node.stream_ops = MEMFS.ops_table.file.stream;


      node.usedBytes = 0;




      node.contents = MEMFS.emptyFileContents ??= new Uint8Array(0);
    } else if (FS.isLink(node.mode)) {
      node.node_ops = MEMFS.ops_table.link.node;
      node.stream_ops = MEMFS.ops_table.link.stream;
    } else if (FS.isChrdev(node.mode)) {
      node.node_ops = MEMFS.ops_table.chrdev.node;
      node.stream_ops = MEMFS.ops_table.chrdev.stream;
    }
    node.atime = node.mtime = node.ctime = Date.now();

    if (parent) {
      parent.contents[name] = node;
      parent.atime = parent.mtime = parent.ctime = node.atime;
    }
    return node;
  },
  getFileDataAsTypedArray(node) {
    return node.contents.subarray(0, node.usedBytes);
  },
  expandFileStorage(node, newCapacity) {
    var prevCapacity = node.contents.length;
    if (prevCapacity >= newCapacity) return;






    const CAPACITY_DOUBLING_MAX = 1024 * 1024;
    newCapacity = Math.max(newCapacity, (prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125)) >>> 0);
    if (prevCapacity) newCapacity = Math.max(newCapacity, 256);

    var oldContents = MEMFS.getFileDataAsTypedArray(node);
    node.contents = new Uint8Array(newCapacity);

    node.contents.set(oldContents);
  },
  resizeFileStorage(node, newSize) {
    if (node.usedBytes == newSize) return;
    var oldContents = node.contents;
    node.contents = new Uint8Array(newSize);

    node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes)));

    node.usedBytes = newSize;
  },
  node_ops: {
    getattr(node) {
      var attr = {};

      attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
      attr.ino = node.id;
      attr.mode = node.mode;
      attr.nlink = 1;
      attr.uid = 0;
      attr.gid = 0;
      attr.rdev = node.rdev;
      if (FS.isDir(node.mode)) {
        attr.size = 4096;
      } else if (FS.isFile(node.mode)) {
        attr.size = node.usedBytes;
      } else if (FS.isLink(node.mode)) {
        attr.size = node.link.length;
      } else {
        attr.size = 0;
      }
      attr.atime = new Date(node.atime);
      attr.mtime = new Date(node.mtime);
      attr.ctime = new Date(node.ctime);


      attr.blksize = 4096;
      attr.blocks = Math.ceil(attr.size / attr.blksize);
      return attr;
    },
    setattr(node, attr) {
      for (const key of [ "mode", "atime", "mtime", "ctime" ]) {
        if (attr[key] != null) {
          node[key] = attr[key];
        }
      }
      if (attr.size !== undefined) {
        MEMFS.resizeFileStorage(node, attr.size);
      }
    },
    lookup(parent, name) {


      if (!MEMFS.doesNotExistError) {
        MEMFS.doesNotExistError = new FS.ErrnoError(ENOENT);
          MEMFS.doesNotExistError.stack = "<generic error, no stack>";
      }
      throw MEMFS.doesNotExistError;
    },
    mknod(parent, name, mode, dev = undefined) {
      return MEMFS.createNode(parent, name, mode, dev);
    },
    rename(old_node, new_dir, new_name) {
      var new_node;
      try {
        new_node = FS.lookupNode(new_dir, new_name);
      } catch (e) {}
      if (new_node && FS.isDir(old_node.mode)) {

        for (var i in new_node.contents) {
          throw new FS.ErrnoError(ENOTEMPTY);
        }
      }

      delete old_node.parent.contents[old_node.name];
      new_dir.contents[new_name] = old_node;
      old_node.name = new_name;
      new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
    },
    unlink(parent, name) {
      delete parent.contents[name];
      parent.ctime = parent.mtime = Date.now();
    },
    rmdir(parent, name) {
      var node = FS.lookupNode(parent, name);
      for (var i in node.contents) {
        throw new FS.ErrnoError(ENOTEMPTY);
      }
      delete parent.contents[name];
      parent.ctime = parent.mtime = Date.now();
    },
    readdir(node) {
      return [ ".", "..", ...Object.keys(node.contents) ];
    },
    symlink(parent, newname, oldpath) {
      var node = MEMFS.createNode(parent, newname, S_IRWXUGO | S_IFLNK, 0);
      node.link = oldpath;
      return node;
    },
    readlink(node) {
      if (!FS.isLink(node.mode)) {
        throw new FS.ErrnoError(EINVAL);
      }
      return node.link;
    }
  },
  stream_ops: {
    read(stream, buffer, offset, length, position) {
      var contents = stream.node.contents;
      if (position >= stream.node.usedBytes) return 0;
      var size = Math.min(stream.node.usedBytes - position, length);
      buffer.set(contents.subarray(position, position + size), offset);
      return size;
    },
    write(stream, buffer, offset, length, position, canOwn) {




      if (buffer.buffer === (growMemViews(), HEAP8).buffer) {
        canOwn = false;
      }
      if (!length) return 0;
      var node = stream.node;
      node.mtime = node.ctime = Date.now();
      if (canOwn) {
        node.contents = buffer.subarray(offset, offset + length);
        node.usedBytes = length;
      } else if (!node.usedBytes && !position) {

        node.contents = buffer.slice(offset, offset + length);
        node.usedBytes = length;
      } else {
        MEMFS.expandFileStorage(node, position + length);

        node.contents.set(buffer.subarray(offset, offset + length), position);
        node.usedBytes = Math.max(node.usedBytes, position + length);
      }
      return length;
    },
    llseek(stream, offset, whence) {
      var position = offset;
      if (whence === SEEK_CUR) {
        position += stream.position;
      } else if (whence === SEEK_END) {
        if (FS.isFile(stream.node.mode)) {
          position += stream.node.usedBytes;
        }
      }
      if (position < 0) {
        throw new FS.ErrnoError(EINVAL);
      }
      return position;
    },
    mmap(stream, length, position, prot, flags) {
      if (!FS.isFile(stream.node.mode)) {
        throw new FS.ErrnoError(ENODEV);
      }
      var ptr;
      var allocated;
      var contents = stream.node.contents;

      if (!(flags & MAP_PRIVATE) && contents.buffer === (growMemViews(), HEAP8).buffer) {


        allocated = false;
        ptr = contents.byteOffset;
      } else {
        allocated = true;
        ptr = mmapAlloc(length);
        if (!ptr) {
          throw new FS.ErrnoError(ENOMEM);
        }
        if (contents) {

          if (position > 0 || position + length < contents.length) {
            if (contents.subarray) {
              contents = contents.subarray(position, position + length);
            } else {
              contents = contents.slice(position, position + length);
            }
          }
          (growMemViews(), HEAP8).set(contents, ptr);
        }
      }
      return {
        ptr,
        allocated
      };
    },
    msync(stream, buffer, offset, length, mmapFlags) {
      MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);

      return 0;
    }
  }
};

const isUnityTelemetryPath = path => /^\/persist\/external\/Unity\/[^/]+\/(?:Analytics|Insights)(?:\/|$)/.test(path);

var IDBFS = {
  dbs: new Map,
  indexedDB: () => indexedDB,
  queuePersist: mount => {
    function onPersistComplete() {
      if (mount.idbPersistState === "again") startPersist(); else {
        mount.idbPersistState = 0;

        IDBFS.onAutoPersistStateChanged?.(false);
      }
    }
    function startPersist() {
      mount.idbPersistState = "idb";

      IDBFS.onAutoPersistStateChanged?.(true);
      IDBFS.syncfs(mount,   false, onPersistComplete);
    }
    if (!mount.idbPersistState) {





      mount.idbPersistState = setTimeout(startPersist, 0);
    } else if (mount.idbPersistState === "idb") {




      mount.idbPersistState = "again";
    }
  },
  mount: mount => {

    var mnt = MEMFS.mount(mount);


    if (mount?.opts?.autoPersist) {
      mount.idbPersistState = 0;

      var memfs_node_ops = mnt.node_ops;
      mnt.node_ops = {
        ...mnt.node_ops
      };

      mnt.node_ops.mknod = (parent, name, mode, dev) => {
        var node = memfs_node_ops.mknod(parent, name, mode, dev);

        node.node_ops = mnt.node_ops;

        node.idbfs_mount = mnt.mount;

        node.memfs_stream_ops = node.stream_ops;

        node.stream_ops = {
          ...node.stream_ops
        };

        node.stream_ops.write = (stream, buffer, offset, length, position, canOwn) => {

          stream.node.isModified = true;
          return node.memfs_stream_ops.write(stream, buffer, offset, length, position, canOwn);
        };

        node.stream_ops.close = stream => {
          var n = stream.node;
          if (n.isModified) {
            IDBFS.queuePersist(n.idbfs_mount);
            n.isModified = false;
          }
          if (n.memfs_stream_ops.close) return n.memfs_stream_ops.close(stream);
        };

        IDBFS.queuePersist(mnt.mount);
        return node;
      };

      mnt.node_ops.rmdir = (...args) => (IDBFS.queuePersist(mnt.mount), memfs_node_ops.rmdir(...args));
      mnt.node_ops.symlink = (...args) => (IDBFS.queuePersist(mnt.mount), memfs_node_ops.symlink(...args));
      mnt.node_ops.unlink = (...args) => (IDBFS.queuePersist(mnt.mount), memfs_node_ops.unlink(...args));
      mnt.node_ops.rename = (...args) => (IDBFS.queuePersist(mnt.mount), memfs_node_ops.rename(...args));
    }
    return mnt;
  },
  syncfs: (mount, populate, callback) => {
    IDBFS.getLocalSet(mount, (err, local) => {
      if (err) return callback(err);
      IDBFS.getRemoteSet(mount, (err, remote) => {
        if (err) return callback(err);
        var src = populate ? remote : local;
        var dst = populate ? local : remote;
        IDBFS.reconcile(src, dst, callback);
      });
    });
  },
  quit: () => {
    for (var value of IDBFS.dbs.values()) {
      value.close();
    }
    IDBFS.dbs.clear();
  },
  getDB: (name, callback) => {

    var db = IDBFS.dbs.get(name);
    if (db) {
      return callback(null, db);
    }
    var req;
    try {
      req = IDBFS.indexedDB().open(name === "/persist" ? "apollo:unity:bitlife-modern" : name, IDBFS_DB_VERSION);
    } catch (e) {
      return callback(e);
    }
    if (!req) {
      return callback("Unable to connect to IndexedDB");
    }
    req.onupgradeneeded = e => {
      var db =   (e.target.result);
      var transaction = e.target.transaction;
      var fileStore;
      if (db.objectStoreNames.contains(IDBFS_DB_STORE_NAME)) {
        fileStore = transaction.objectStore(IDBFS_DB_STORE_NAME);
      } else {
        fileStore = db.createObjectStore(IDBFS_DB_STORE_NAME);
      }
      if (!fileStore.indexNames.contains("timestamp")) {
        fileStore.createIndex("timestamp", "timestamp", {
          unique: false
        });
      }
    };
    req.onsuccess = () => {
      db =   (req.result);

      IDBFS.dbs.set(name, db);
      callback(null, db);
    };
    req.onerror = e => {
      callback(e.target.error);
      e.preventDefault();
    };
  },
  getLocalSet: (mount, callback) => {
    var entries = new Map;
    function isRealDir(p) {
      return p !== "." && p !== "..";
    }
    function toAbsolute(root) {
      return p => PATH.join2(root, p);
    }
    var check = FS.readdir(mount.mountpoint).filter(isRealDir).map(toAbsolute(mount.mountpoint));
    while (check.length) {
      var path = check.pop();
      if (isUnityTelemetryPath(path)) continue;
      var stat;
      try {
        stat = FS.lstat(path);
      } catch (e) {
        return callback(e);
      }
      if (FS.isDir(stat.mode)) {
        check.push(...FS.readdir(path).filter(isRealDir).map(toAbsolute(path)));
      }
      entries.set(path, {
        "timestamp": stat.mtime
      });
    }
    return callback(null, {
      type: "local",
      entries
    });
  },
  getRemoteSet: (mount, callback) => {
    var entries = new Map;
    IDBFS.getDB(mount.mountpoint, (err, db) => {
      if (err) return callback(err);
      try {
        var transaction = db.transaction([ IDBFS_DB_STORE_NAME ], "readonly");
        transaction.onerror = e => {
          callback(e.target.error);
          e.preventDefault();
        };
        var store = transaction.objectStore(IDBFS_DB_STORE_NAME);
        var index = store.index("timestamp");
        index.openKeyCursor().onsuccess = event => {
          var cursor = event.target.result;
          if (!cursor) {
            return callback(null, {
              type: "remote",
              db,
              entries
            });
          }
          entries.set(cursor.primaryKey, {
            "timestamp": cursor.key
          });
          cursor.continue();
        };
      } catch (e) {
        return callback(e);
      }
    });
  },
  loadLocalEntry: (path, callback) => {
    var stat, node;
    try {
      var lookup = FS.lookupPath(path);
      node = lookup.node;
      stat = FS.lstat(path);
    } catch (e) {
      return callback(e);
    }
    if (FS.isDir(stat.mode)) {
      return callback(null, {
        "timestamp": stat.mtime,
        "mode": stat.mode
      });
    } else if (FS.isLink(stat.mode)) {
      return callback(null, {
        "timestamp": stat.mtime,
        "mode": stat.mode,
        "link": node.link
      });
    } else if (FS.isFile(stat.mode)) {


      node.contents = MEMFS.getFileDataAsTypedArray(node);
      return callback(null, {
        "timestamp": stat.mtime,
        "mode": stat.mode,
        "contents": node.contents
      });
    } else {
      return callback(new Error("node type not supported"));
    }
  },
  storeLocalEntry: (path, entry, callback) => {
    if (isUnityTelemetryPath(path)) return callback(null);
    try {
      if (FS.isDir(entry["mode"])) {
        FS.mkdirTree(path, entry["mode"]);
      } else if (FS.isLink(entry["mode"])) {
        FS.symlink(entry["link"], path);
      } else if (FS.isFile(entry["mode"])) {
        FS.writeFile(path, entry["contents"], {
          canOwn: true
        });
      } else {
        return callback(new Error("node type not supported"));
      }
      FS.chmod(path, entry["mode"]);
      FS.utime(path, entry["timestamp"], entry["timestamp"]);
    } catch (e) {
      return callback(e);
    }
    callback(null);
  },
  removeLocalEntry: (path, callback) => {
    try {
      var stat = FS.lstat(path);
      if (FS.isDir(stat.mode)) {
        FS.rmdir(path);
      } else {
        FS.unlink(path);
      }
    } catch (e) {
      return callback(e);
    }
    callback(null);
  },
  loadRemoteEntry: (store, path, callback) => {
    var req = store.get(path);
    req.onsuccess = event => callback(null, event.target.result);
    req.onerror = e => {
      callback(e.target.error);
      e.preventDefault();
    };
  },
  storeRemoteEntry: (store, path, entry, callback) => {
    try {
      var req = store.put(entry, path);
    } catch (e) {
      callback(e);
      return;
    }
    req.onsuccess = event => callback();
    req.onerror = e => {
      callback(e.target.error);
      e.preventDefault();
    };
  },
  removeRemoteEntry: (store, path, callback) => {
    var req = store.delete(path);
    req.onsuccess = event => callback();
    req.onerror = e => {
      callback(e.target.error);
      e.preventDefault();
    };
  },
  reconcile: (src, dst, callback) => {
    var total = 0;
    var create = [];
    for (var [key, e] of src.entries) {
      var e2 = dst.entries.get(key);
      if (!e2 || e["timestamp"].getTime() != e2["timestamp"].getTime()) {
        create.push(key);
        total++;
      }
    }
    var remove = [];
    for (var key of dst.entries.keys()) {
      if (!src.entries.has(key)) {
        remove.push(key);
        total++;
      }
    }
    if (!total) {
      return callback(null);
    }
    var errored = false;
    var db = src.type === "remote" ? src.db : dst.db;
    var transaction = db.transaction([ IDBFS_DB_STORE_NAME ], "readwrite");
    var store = transaction.objectStore(IDBFS_DB_STORE_NAME);
    function done(err) {
      if (err && !errored) {
        errored = true;
        return callback(err);
      }
    }

    transaction.onerror = transaction.onabort = e => {
      done(e.target.error);
      e.preventDefault();
    };
    transaction.oncomplete = e => {
      if (!errored) {
        callback(null);
      }
    };


    for (const path of create.sort()) {
      if (dst.type === "local") {
        IDBFS.loadRemoteEntry(store, path, (err, entry) => {
          if (err) return done(err);
          IDBFS.storeLocalEntry(path, entry, done);
        });
      } else {
        IDBFS.loadLocalEntry(path, (err, entry) => {
          if (err) return done(err);
          IDBFS.storeRemoteEntry(store, path, entry, done);
        });
      }
    }


    for (var path of remove.sort().reverse()) {
      if (dst.type === "local") {
        IDBFS.removeLocalEntry(path, done);
      } else {
        IDBFS.removeRemoteEntry(store, path, done);
      }
    }
  }
};

const NAME_MAX = 255;

const O_ACCMODE = 2097155;

const O_DIRECTORY = 65536;

const O_EXCL = 128;

const O_NOFOLLOW = 131072;

const POLLNVAL = 32;

const PROT_WRITE = 2;

const SEEK_SET = 0;

const SYMLOOP_MAX = 40;

const S_IALLUGO = 4095;

const S_IFBLK = 24576;

const S_IFCHR = 8192;

const S_IFIFO = 4096;

const S_IFMT = 61440;

const S_IFREG = 32768;

const S_IFSOCK = 49152;

const S_ISVTX = 512;

const B38400 = 15;

const CREAD = 128;

const CSIZE = 48;

const ECHO = 8;

const ECHOCTL = 512;

const ECHOE = 16;

const ECHOK = 32;

const ECHOKE = 2048;

const ENXIO = 60;

var FS_stdin_getChar_buffer = [];

var FS_stdin_getChar = () => {
  if (!FS_stdin_getChar_buffer.length) {
    var result = null;
    if (ENVIRONMENT_IS_NODE) {

      var BUFSIZE = 256;
      var buf = Buffer.alloc(BUFSIZE);
      var bytesRead = 0;
      try {
        bytesRead = fs.readSync(process.stdin.fd, buf, 0, BUFSIZE);
      } catch (e) {



        if (e.toString().includes("EOF")) bytesRead = 0; else throw e;
      }
      if (bytesRead > 0) {
        result = buf.toString("utf-8", 0, bytesRead);
      }
    } else if (globalThis.window?.prompt) {

      result = window.prompt("Input: ");

      if (result !== null) {
        result += "\n";
      }
    } else {}
    if (!result) {
      return null;
    }
    FS_stdin_getChar_buffer = intArrayFromString(result, true);
  }
  return FS_stdin_getChar_buffer.shift();
};

const ICANON = 2;

const ICRNL = 256;

const IEXTEN = 32768;

const IMAXBEL = 8192;

const ISIG = 1;

const IUTF8 = 16384;

const IXON = 1024;

const ONLCR = 4;

const OPOST = 1;

var TTY = {
  ttys: [],
  init() {},
  shutdown() {},
  register(dev, ops) {
    TTY.ttys[dev] = {
      input: [],
      output: [],
      ops
    };
    FS.registerDevice(dev, TTY.stream_ops);
  },
  stream_ops: {
    open(stream) {
      var tty = TTY.ttys[stream.node.rdev];
      if (!tty) {
        throw new FS.ErrnoError(ENODEV);
      }
      stream.tty = tty;
      stream.seekable = false;
    },
    close(stream) {

      stream.tty.ops.fsync(stream.tty);
    },
    fsync(stream) {
      stream.tty.ops.fsync(stream.tty);
    },
    read(stream, buffer, offset, length, pos) {
      if (!stream.tty || !stream.tty.ops.get_char) {
        throw new FS.ErrnoError(ENXIO);
      }
      var bytesRead = 0;
      for (var i = 0; i < length; i++) {
        var result;
        try {
          result = stream.tty.ops.get_char(stream.tty);
        } catch (e) {
          throw new FS.ErrnoError(EIO);
        }
        if (result === undefined && !bytesRead) {
          throw new FS.ErrnoError(EAGAIN);
        }
        if (result === null || result === undefined) break;
        bytesRead++;
        buffer[offset + i] = result;


        if (result === 10) break;
      }
      if (bytesRead) {
        stream.node.atime = Date.now();
      }
      return bytesRead;
    },
    write(stream, buffer, offset, length, pos) {
      if (!stream.tty || !stream.tty.ops.put_char) {
        throw new FS.ErrnoError(ENXIO);
      }
      try {
        for (var i = 0; i < length; i++) {
          stream.tty.ops.put_char(stream.tty, buffer[offset + i]);
        }
      } catch (e) {
        throw new FS.ErrnoError(EIO);
      }
      if (length) {
        stream.node.mtime = stream.node.ctime = Date.now();
      }
      return i;
    }
  },
  default_tty_ops: {
    get_char(tty) {
      return FS_stdin_getChar();
    },
    put_char(tty, val) {
      if (val === null || val === 10) {
        out(UTF8ArrayToString(tty.output));
        tty.output = [];
      } else {
        if (val != 0) tty.output.push(val);
      }
    },
    fsync(tty) {
      if (tty.output?.length > 0) {
        out(UTF8ArrayToString(tty.output));
        tty.output = [];
      }
    },
    ioctl_tcgets(tty) {

      return {
        c_iflag: ICRNL | IXON | IMAXBEL | IUTF8,
        c_oflag: OPOST | ONLCR,
        c_cflag: B38400 | CSIZE | CREAD,
        c_lflag: ISIG | ICANON | ECHO | ECHOE | ECHOK | ECHOCTL | ECHOKE | IEXTEN,
        c_cc: [ 3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ]
      };
    },
    ioctl_tcsets(tty, optional_actions, data) {

      return 0;
    },
    ioctl_tiocgwinsz(tty) {
      return [ 24, 80 ];
    }
  },
  default_tty1_ops: {
    put_char(tty, val) {
      if (val === null || val === 10) {
        err(UTF8ArrayToString(tty.output));
        tty.output = [];
      } else {
        if (val != 0) tty.output.push(val);
      }
    },
    fsync(tty) {
      if (tty.output?.length > 0) {
        err(UTF8ArrayToString(tty.output));
        tty.output = [];
      }
    }
  }
};

var initRandomFill = () => view => (view.set(crypto.getRandomValues(new Uint8Array(view.byteLength))),
0);

var randomFill = view => (randomFill = initRandomFill())(view);

var FS = {
  root: null,
  mounts: [],
  devices: {},
  streams: [],
  nextInode: 1,
  nameTable: [],
  currentPath: "/",
  initialized: false,
  ignorePermissions: true,
  syncFSRequests: 0,
  ErrnoError: class {
    name="ErrnoError";






    constructor(errno) {
      this.errno = errno;
    }
  },
  FSStream: class {
    shared={};
    get object() {
      return this.node;
    }
    set object(val) {
      this.node = val;
    }
    get isRead() {
      return (this.flags & O_ACCMODE) !== O_WRONLY;
    }
    get isWrite() {
      return (this.flags & O_ACCMODE) !== O_RDONLY;
    }
    get isAppend() {
      return (this.flags & O_APPEND);
    }
    get flags() {
      return this.shared.flags;
    }
    set flags(val) {
      this.shared.flags = val;
    }
    get position() {
      return this.shared.position;
    }
    set position(val) {
      this.shared.position = val;
    }
  },
  FSNode: class {
    node_ops={};
    stream_ops={};
    readMode=S_IRUGO | S_IXUGO;
    writeMode=S_IWUGO;
    mounted=null;
    constructor(parent, name, mode, rdev) {
      if (!parent) {
        parent = this;
      }
      this.parent = parent;
      this.mount = parent.mount;
      this.id = FS.nextInode++;
      this.name = name;
      this.mode = mode;
      this.rdev = rdev;
      this.atime = this.mtime = this.ctime = Date.now();
    }
    get read() {
      return (this.mode & this.readMode) === this.readMode;
    }
    set read(val) {
      val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
    }
    get write() {
      return (this.mode & this.writeMode) === this.writeMode;
    }
    set write(val) {
      val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
    }
    get isFolder() {
      return FS.isDir(this.mode);
    }
    get isDevice() {
      return FS.isChrdev(this.mode);
    }






    addListener(cb, exclusive = false) {
      var entry = {
        cb,
        exclusive
      };
      var listeners = (this.listeners ??= new Set);
      listeners.add(entry);
      return {
        listeners,
        entry
      };
    }
    notifyListeners(flags) {













      if (!this.listeners) return;




      var excl;
      for (var entry of this.listeners) {
        if (entry.exclusive) (excl ||= []).push(entry); else entry.cb(flags);
      }
      if (excl) {
        var i = (this.exclTurn || 0) % excl.length;
        this.exclTurn = i + 1;
        excl[i].cb(flags);
      }
    }
  },
  lookupPath(path, opts = {}) {
    if (!path) {
      throw new FS.ErrnoError(ENOENT);
    }
    opts.follow_mount ??= true;
    if (!PATH.isAbs(path)) {
      path = FS.cwd() + "/" + path;
    }

    linkloop: for (var nlinks = 0; nlinks < SYMLOOP_MAX; nlinks++) {

      var parts = path.split("/").filter(p => !!p);

      var current = FS.root;
      var current_path = "/";
      for (var i = 0; i < parts.length; i++) {
        var islast = (i === parts.length - 1);
        if (islast && opts.parent) {

          break;
        }
        if (parts[i] === ".") {
          continue;
        }
        if (parts[i] === "..") {
          current_path = PATH.dirname(current_path);
          if (FS.isRoot(current)) {
            path = current_path + "/" + parts.slice(i + 1).join("/");


            nlinks--;
            continue linkloop;
          } else {
            current = current.parent;
          }
          continue;
        }
        current_path = PATH.join2(current_path, parts[i]);
        try {
          current = FS.lookupNode(current, parts[i]);
        } catch (e) {



          if ((e?.errno === ENOENT) && islast && opts.noent_okay) {
            return {
              path: current_path
            };
          }
          throw e;
        }

        if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) {
          current = current.mounted.root;
        }


        if (FS.isLink(current.mode) && (!islast || opts.follow)) {
          if (!current.node_ops.readlink) {
            throw new FS.ErrnoError(ENOSYS);
          }
          var link = current.node_ops.readlink(current);
          if (!PATH.isAbs(link)) {
            link = PATH.dirname(current_path) + "/" + link;
          }
          path = link + "/" + parts.slice(i + 1).join("/");
          continue linkloop;
        }
      }
      return {
        path: current_path,
        node: current
      };
    }
    throw new FS.ErrnoError(ELOOP);
  },
  getPath(node) {
    var path;
    while (true) {
      if (FS.isRoot(node)) {
        var mount = node.mount.mountpoint;
        if (!path) return mount;
        return mount[mount.length - 1] !== "/" ? `${mount}/${path}` : mount + path;
      }
      path = path ? `${node.name}/${path}` : node.name;
      node = node.parent;
    }
  },
  hashName(parentid, name) {
    var hash = 0;
    for (var i = 0; i < name.length; i++) {
      hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
    }
    return ((parentid + hash) >>> 0) % FS.nameTable.length;
  },
  hashAddNode(node) {
    var hash = FS.hashName(node.parent.id, node.name);
    node.name_next = FS.nameTable[hash];
    FS.nameTable[hash] = node;
  },
  hashRemoveNode(node) {
    var hash = FS.hashName(node.parent.id, node.name);
    if (FS.nameTable[hash] === node) {
      FS.nameTable[hash] = node.name_next;
    } else {
      var current = FS.nameTable[hash];
      while (current) {
        if (current.name_next === node) {
          current.name_next = node.name_next;
          break;
        }
        current = current.name_next;
      }
    }
  },
  lookupNode(parent, name) {
    var errCode = FS.mayLookup(parent);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    var hash = FS.hashName(parent.id, name);
    for (var node = FS.nameTable[hash]; node; node = node.name_next) {
      var nodeName = node.name;
      if (node.parent.id === parent.id && nodeName === name) {
        return node;
      }
    }

    return FS.lookup(parent, name);
  },
  createNode(parent, name, mode, rdev = undefined) {
    var node = new FS.FSNode(parent, name, mode, rdev);
    FS.hashAddNode(node);
    return node;
  },
  destroyNode(node) {
    FS.hashRemoveNode(node);
  },
  isRoot(node) {
    return node === node.parent;
  },
  isMountpoint(node) {
    return !!node.mounted;
  },
  isFile(mode) {
    return (mode & S_IFMT) === S_IFREG;
  },
  isDir(mode) {
    return (mode & S_IFMT) === S_IFDIR;
  },
  isLink(mode) {
    return (mode & S_IFMT) === S_IFLNK;
  },
  isChrdev(mode) {
    return (mode & S_IFMT) === S_IFCHR;
  },
  isBlkdev(mode) {
    return (mode & S_IFMT) === S_IFBLK;
  },
  isFIFO(mode) {
    return (mode & S_IFMT) === S_IFIFO;
  },
  isSocket(mode) {
    return (mode & S_IFSOCK) === S_IFSOCK;
  },
  flagsToPermissionString(flag) {
    var perms = [ "r", "w", "rw" ][flag & 3];
    if ((flag & O_TRUNC)) {
      perms += "w";
    }
    return perms;
  },
  nodePermissions(node, perms) {
    if (FS.ignorePermissions) {
      return 0;
    }

    if (perms.includes("r") && !(node.mode & S_IRUGO)) {
      return EACCES;
    }
    if (perms.includes("w") && !(node.mode & S_IWUGO)) {
      return EACCES;
    }
    if (perms.includes("x") && !(node.mode & S_IXUGO)) {
      return EACCES;
    }
    return 0;
  },
  mayLookup(dir) {
    if (!FS.isDir(dir.mode)) return ENOTDIR;
    var errCode = FS.nodePermissions(dir, "x");
    if (errCode) return errCode;
    if (!dir.node_ops.lookup) return EACCES;
    return 0;
  },
  mayCreate(dir, name) {
    if (!FS.isDir(dir.mode)) {
      return ENOTDIR;
    }
    try {
      var node = FS.lookupNode(dir, name);
      return EEXIST;
    } catch (e) {}
    return FS.nodePermissions(dir, "wx");
  },
  mayDelete(dir, name, isdir) {
    var node;
    try {
      node = FS.lookupNode(dir, name);
    } catch (e) {
      return e.errno;
    }
    var errCode = FS.nodePermissions(dir, "wx");
    if (errCode) {
      return errCode;
    }
    if (isdir) {
      if (!FS.isDir(node.mode)) {
        return ENOTDIR;
      }
      if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) {
        return EBUSY;
      }
    } else if (FS.isDir(node.mode)) {
      return EISDIR;
    }
    return 0;
  },
  mayOpen(node, flags) {
    if (!node) {
      return ENOENT;
    }
    if (FS.isLink(node.mode)) {
      return ELOOP;
    }
    var mode = FS.flagsToPermissionString(flags);
    if (FS.isDir(node.mode)) {


      if (mode !== "r" || (flags & (O_TRUNC | O_CREAT))) {
        return EISDIR;
      }
    }
    return FS.nodePermissions(node, mode);
  },
  checkOpExists(op, err) {
    if (!op) {
      throw new FS.ErrnoError(err);
    }
    return op;
  },
  nextfd() {
    for (var fd = 0; fd <= FS_MAX_OPEN_FDS; fd++) {
      if (!FS.streams[fd]) {
        return fd;
      }
    }
    throw new FS.ErrnoError(EMFILE);
  },
  getStreamChecked(fd) {
    var stream = FS.getStream(fd);
    if (!stream) {
      throw new FS.ErrnoError(EBADF);
    }
    return stream;
  },
  getStream: fd => FS.streams[fd],
  createStream(stream, fd = -1) {

    stream = Object.assign(new FS.FSStream, stream);
    if (fd == -1) {
      fd = FS.nextfd();
    }
    stream.fd = fd;
    FS.streams[fd] = stream;
    return stream;
  },
  closeStream(fd) {
    FS.streams[fd] = null;
  },
  dupStream(origStream, fd = -1) {
    var stream = FS.createStream(origStream, fd);
    stream.stream_ops?.dup?.(stream);
    return stream;
  },
  doSetAttr(stream, node, attr) {
    var setattr = stream?.stream_ops.setattr;
    var arg = setattr ? stream : node;
    setattr ??= node.node_ops.setattr;
    FS.checkOpExists(setattr, EPERM);
    try {
      setattr(arg, attr);
    } catch (e) {
      if (e instanceof RangeError) {
        throw new FS.ErrnoError(EFBIG);
      }
      throw e;
    }
  },
  chrdev_stream_ops: {
    open(stream) {
      var device = FS.getDevice(stream.node.rdev);

      stream.stream_ops = device.stream_ops;

      stream.stream_ops.open?.(stream);
    },
    llseek() {
      throw new FS.ErrnoError(ESPIPE);
    }
  },
  major: dev => ((dev) >> 8),
  minor: dev => ((dev) & 255),
  makedev: (ma, mi) => ((ma) << 8 | (mi)),
  registerDevice(dev, ops) {
    FS.devices[dev] = {
      stream_ops: ops
    };
  },
  getDevice: dev => FS.devices[dev],
  getMounts(mount) {
    var mounts = [];
    var check = [ mount ];
    while (check.length) {
      var m = check.pop();
      mounts.push(m);
      check.push(...m.mounts);
    }
    return mounts;
  },
  syncfs(populate, callback) {
    if (typeof populate === "function") {
      callback = populate;
      populate = false;
    }
    FS.syncFSRequests++;
    if (FS.syncFSRequests > 1) {
      err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
    }
    var mounts = FS.getMounts(FS.root.mount);
    var completed = 0;
    function doCallback(errCode) {
      FS.syncFSRequests--;
      return callback(errCode);
    }
    function done(errCode) {
      if (errCode) {
        if (!done.errored) {
          done.errored = true;
          return doCallback(errCode);
        }
        return;
      }
      if (++completed >= mounts.length) {
        doCallback(null);
      }
    }

    for (var mount of mounts) {
      if (mount.type.syncfs) {
        mount.type.syncfs(mount, populate, done);
      } else {
        done(null);
      }
    }
  },
  mount(type, opts, mountpoint) {
    var root = mountpoint === "/";
    var pseudo = !mountpoint;
    var node;
    if (root && FS.root) {
      throw new FS.ErrnoError(EBUSY);
    } else if (!root && !pseudo) {
      var lookup = FS.lookupPath(mountpoint, {
        follow_mount: false
      });
      mountpoint = lookup.path;

      node = lookup.node;
      if (FS.isMountpoint(node)) {
        throw new FS.ErrnoError(EBUSY);
      }
      if (!FS.isDir(node.mode)) {
        throw new FS.ErrnoError(ENOTDIR);
      }
    }
    var mount = {
      type,
      opts,
      mountpoint,
      mounts: []
    };

    var mountRoot = type.mount(mount);
    mountRoot.mount = mount;
    mount.root = mountRoot;
    if (root) {
      FS.root = mountRoot;
    } else if (node) {

      node.mounted = mount;

      if (node.mount) {
        node.mount.mounts.push(mount);
      }
    }
    return mountRoot;
  },
  unmount(mountpoint) {
    var lookup = FS.lookupPath(mountpoint, {
      follow_mount: false
    });
    if (!FS.isMountpoint(lookup.node)) {
      throw new FS.ErrnoError(EINVAL);
    }

    var node = lookup.node;
    var mount = node.mounted;
    var mounts = FS.getMounts(mount);
    for (var [hash, current] of Object.entries(FS.nameTable)) {
      while (current) {
        var next = current.name_next;
        if (mounts.includes(current.mount)) {
          FS.destroyNode(current);
        }
        current = next;
      }
    }

    node.mounted = null;

    var idx = node.mount.mounts.indexOf(mount);
    node.mount.mounts.splice(idx, 1);
  },
  lookup(parent, name) {
    return parent.node_ops.lookup(parent, name);
  },
  mknod(path, mode, dev) {
    var lookup = FS.lookupPath(path, {
      parent: true
    });
    var parent = lookup.node;
    var name = PATH.basename(path);
    if (!name) {
      throw new FS.ErrnoError(EINVAL);
    }
    if (name === "." || name === "..") {
      throw new FS.ErrnoError(EEXIST);
    }
    var errCode = FS.mayCreate(parent, name);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.mknod) {
      throw new FS.ErrnoError(EPERM);
    }
    return parent.node_ops.mknod(parent, name, mode, dev);
  },
  statfs(path) {
    return FS.statfsNode(FS.lookupPath(path, {
      follow: true
    }).node);
  },
  statfsStream(stream) {



    return FS.statfsNode(stream.node);
  },
  statfsNode(node) {



    var rtn = {
      bsize: 4096,
      frsize: 4096,
      blocks: 1e6,
      bfree: 5e5,
      bavail: 5e5,
      files: FS.nextInode,
      ffree: FS.nextInode - 1,
      fsid: 42,
      flags: 2,
      namelen: NAME_MAX
    };
    if (node.node_ops.statfs) {
      Object.assign(rtn, node.node_ops.statfs(node.mount.opts.root));
    }
    return rtn;
  },
  create(path, mode = S_IRUGO | S_IWUGO) {
    mode &= S_IALLUGO;
    mode |= S_IFREG;
    return FS.mknod(path, mode, 0);
  },
  mkdir(path, mode = S_IRWXUGO) {
    mode &= S_IRWXUGO | S_ISVTX;
    mode |= S_IFDIR;
    return FS.mknod(path, mode, 0);
  },
  mkdirTree(path, mode = S_IRWXUGO) {
    var dirs = path.split("/");
    var d = "";
    for (var dir of dirs) {
      if (!dir) continue;
      if (d || PATH.isAbs(path)) d += "/";
      d += dir;
      try {
        FS.mkdir(d, mode);
      } catch (e) {
        if (e.errno != EEXIST) throw e;
      }
    }
  },
  mkdev(path, mode, dev = undefined) {
    if (typeof dev === "undefined") {
      dev = mode;
      mode = S_IRUGO | S_IWUGO;
    }
    mode |= S_IFCHR;
    return FS.mknod(path, mode, dev);
  },
  symlink(oldpath, newpath) {
    if (!PATH_FS.resolve(oldpath)) {
      throw new FS.ErrnoError(ENOENT);
    }
    var lookup = FS.lookupPath(newpath, {
      parent: true
    });
    var parent = lookup.node;
    if (!parent) {
      throw new FS.ErrnoError(ENOENT);
    }
    var newname = PATH.basename(newpath);
    var errCode = FS.mayCreate(parent, newname);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.symlink) {
      throw new FS.ErrnoError(EPERM);
    }
    return parent.node_ops.symlink(parent, newname, oldpath);
  },
  link(oldpath, newpath, flags) {
    var lookup = FS.lookupPath(newpath, {
      parent: true
    });
    var parent = lookup.node;
    if (!parent) {
      throw new FS.ErrnoError(ENOENT);
    }
    var newname = PATH.basename(newpath);
    var errCode = FS.mayCreate(parent, newname);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }



    if (!parent.node_ops.link) {
      throw new FS.ErrnoError(EMLINK);
    }
    return parent.node_ops.link(parent, newname, oldpath, flags);
  },
  rename(old_path, new_path) {
    var old_dirname = PATH.dirname(old_path);
    var new_dirname = PATH.dirname(new_path);
    var old_name = PATH.basename(old_path);
    var new_name = PATH.basename(new_path);

    var lookup, old_dir, new_dir;

    lookup = FS.lookupPath(old_path, {
      parent: true
    });
    old_dir = lookup.node;
    lookup = FS.lookupPath(new_path, {
      parent: true
    });
    new_dir = lookup.node;
    if (!old_dir || !new_dir) throw new FS.ErrnoError(ENOENT);

    if (old_dir.mount !== new_dir.mount) {
      throw new FS.ErrnoError(EXDEV);
    }

    var old_node = FS.lookupNode(old_dir, old_name);

    var relative = PATH_FS.relative(old_path, new_dirname);
    if (relative.charAt(0) !== ".") {
      throw new FS.ErrnoError(EINVAL);
    }

    relative = PATH_FS.relative(new_path, old_dirname);
    if (relative.charAt(0) !== ".") {
      throw new FS.ErrnoError(ENOTEMPTY);
    }

    var new_node;
    try {
      new_node = FS.lookupNode(new_dir, new_name);
    } catch (e) {}

    if (old_node === new_node) {
      return;
    }

    var isdir = FS.isDir(old_node.mode);
    var errCode = FS.mayDelete(old_dir, old_name, isdir);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }


    errCode = new_node ? FS.mayDelete(new_dir, new_name, isdir) : FS.mayCreate(new_dir, new_name);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!old_dir.node_ops.rename) {
      throw new FS.ErrnoError(EPERM);
    }
    if (FS.isMountpoint(old_node) || (new_node && FS.isMountpoint(new_node))) {
      throw new FS.ErrnoError(EBUSY);
    }

    if (new_dir !== old_dir) {
      errCode = FS.nodePermissions(old_dir, "w");
      if (errCode) {
        throw new FS.ErrnoError(errCode);
      }
    }

    FS.hashRemoveNode(old_node);

    try {
      old_dir.node_ops.rename(old_node, new_dir, new_name);


      if (new_node) {
        FS.hashRemoveNode(new_node);
      }


      old_node.parent = new_dir;
    } catch (e) {
      throw e;
    } finally {


      FS.hashAddNode(old_node);
    }
  },
  rmdir(path) {
    var lookup = FS.lookupPath(path, {
      parent: true
    });
    var parent = lookup.node;
    var name = PATH.basename(path);
    var node = FS.lookupNode(parent, name);
    var errCode = FS.mayDelete(parent, name, true);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.rmdir) {
      throw new FS.ErrnoError(EPERM);
    }
    if (FS.isMountpoint(node)) {
      throw new FS.ErrnoError(EBUSY);
    }
    parent.node_ops.rmdir(parent, name);
    FS.destroyNode(node);
  },
  readdir(path) {
    var lookup = FS.lookupPath(path, {
      follow: true
    });
    var node = lookup.node;
    var readdir = FS.checkOpExists(node.node_ops.readdir, ENOTDIR);
    return readdir(node);
  },
  unlink(path) {
    var lookup = FS.lookupPath(path, {
      parent: true
    });
    var parent = lookup.node;
    if (!parent) {
      throw new FS.ErrnoError(ENOENT);
    }
    var name = PATH.basename(path);
    var node = FS.lookupNode(parent, name);
    var errCode = FS.mayDelete(parent, name, false);
    if (errCode) {



      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.unlink) {
      throw new FS.ErrnoError(EPERM);
    }
    if (FS.isMountpoint(node)) {
      throw new FS.ErrnoError(EBUSY);
    }
    parent.node_ops.unlink(parent, name);
    FS.destroyNode(node);
  },
  readlink(path) {
    var lookup = FS.lookupPath(path);
    var link = lookup.node;
    if (!link) {
      throw new FS.ErrnoError(ENOENT);
    }
    if (!link.node_ops.readlink) {
      throw new FS.ErrnoError(EINVAL);
    }
    return link.node_ops.readlink(link);
  },
  stat(path, dontFollow = false) {
    var lookup = FS.lookupPath(path, {
      follow: !dontFollow
    });
    var node = lookup.node;
    var getattr = FS.checkOpExists(node.node_ops.getattr, EPERM);
    return getattr(node);
  },
  fstat(fd) {
    var stream = FS.getStreamChecked(fd);
    var node = stream.node;
    var getattr = stream.stream_ops.getattr;
    var arg = getattr ? stream : node;
    getattr ??= node.node_ops.getattr;
    FS.checkOpExists(getattr, EPERM);
    return getattr(arg);
  },
  lstat(path) {
    return FS.stat(path, true);
  },
  doChmod(stream, node, mode, dontFollow = false) {
    FS.doSetAttr(stream, node, {
      mode: (mode & S_IALLUGO) | (node.mode & ~S_IALLUGO),
      ctime: Date.now(),
      dontFollow
    });
  },
  chmod(path, mode, dontFollow = false) {
    var node;
    if (typeof path === "string") {
      var lookup = FS.lookupPath(path, {
        follow: !dontFollow
      });
      node = lookup.node;
    } else {
      node = path;
    }
    FS.doChmod(null, node, mode, dontFollow);
  },
  lchmod(path, mode) {
    FS.chmod(path, mode, true);
  },
  fchmod(fd, mode) {
    var stream = FS.getStreamChecked(fd);
    FS.doChmod(stream, stream.node, mode, false);
  },
  doChown(stream, node, dontFollow = false) {
    FS.doSetAttr(stream, node, {
      timestamp: Date.now(),
      dontFollow
    });
  },
  chown(path, uid, gid, dontFollow = false) {
    var node;
    if (typeof path === "string") {
      var lookup = FS.lookupPath(path, {
        follow: !dontFollow
      });
      node = lookup.node;
    } else {
      node = path;
    }
    FS.doChown(null, node, dontFollow);
  },
  lchown(path, uid, gid) {
    FS.chown(path, uid, gid, true);
  },
  fchown(fd, uid, gid) {
    var stream = FS.getStreamChecked(fd);
    FS.doChown(stream, stream.node, false);
  },
  doTruncate(stream, node, len) {
    if (FS.isDir(node.mode)) {
      throw new FS.ErrnoError(EISDIR);
    }
    if (!FS.isFile(node.mode)) {
      throw new FS.ErrnoError(EINVAL);
    }
    var errCode = FS.nodePermissions(node, "w");
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    FS.doSetAttr(stream, node, {
      size: len,
      timestamp: Date.now()
    });
  },
  truncate(path, len) {
    if (len < 0) {
      throw new FS.ErrnoError(EINVAL);
    }
    var node;
    if (typeof path === "string") {
      var lookup = FS.lookupPath(path, {
        follow: true
      });
      node = lookup.node;
    } else {
      node = path;
    }
    FS.doTruncate(null, node, len);
  },
  ftruncate(fd, len) {
    var stream = FS.getStreamChecked(fd);
    if (len < 0 || (stream.flags & O_ACCMODE) === O_RDONLY) {
      throw new FS.ErrnoError(EINVAL);
    }
    FS.doTruncate(stream, stream.node, len);
  },
  utime(path, atime, mtime, dontFollow = false) {
    var lookup = FS.lookupPath(path, {
      follow: !dontFollow
    });
    FS.doSetAttr(null, lookup.node, {
      atime,
      mtime,
      dontFollow
    });
  },
  open(path, flags, mode = S_IRUGO | S_IWUGO) {
    if (path === "") {
      throw new FS.ErrnoError(ENOENT);
    }
    flags = FS_modeStringToFlags(flags);
    if ((flags & O_CREAT)) {
      mode = (mode & S_IALLUGO) | S_IFREG;
    } else {
      mode = 0;
    }
    var node;
    var isDirPath;
    if (typeof path === "object") {
      node = path;
    } else {
      isDirPath = path.endsWith("/");



      var lookup = FS.lookupPath(path, {
        follow: !(flags & O_NOFOLLOW),
        noent_okay: true
      });
      node = lookup.node;
      path = lookup.path;
    }

    var created = false;
    if ((flags & O_CREAT)) {
      if (node) {

        if ((flags & O_EXCL)) {
          throw new FS.ErrnoError(EEXIST);
        }
      } else if (isDirPath) {
        throw new FS.ErrnoError(EISDIR);
      } else {




        node = FS.mknod(path, mode | S_IRWXUGO, 0);
        created = true;
      }
    }
    if (!node) {
      throw new FS.ErrnoError(ENOENT);
    }

    if (FS.isChrdev(node.mode)) {
      flags &= ~O_TRUNC;
    }

    if ((flags & O_DIRECTORY) && !FS.isDir(node.mode)) {
      throw new FS.ErrnoError(ENOTDIR);
    }



    if (!created) {
      var errCode = FS.mayOpen(node, flags);
      if (errCode) {
        throw new FS.ErrnoError(errCode);
      }
    }

    if ((flags & O_TRUNC) && !created) {
      FS.truncate(node, 0);
    }

    flags &= ~(O_EXCL | O_TRUNC | O_NOFOLLOW);

    var stream = FS.createStream({
      node,
      path: FS.getPath(node),

      flags,
      seekable: true,
      position: 0,
      stream_ops: node.stream_ops,

      ungotten: [],
      error: false
    });

    if (stream.stream_ops.open) {
      stream.stream_ops.open(stream);
    }
    if (created) {
      FS.chmod(node, mode & S_IRWXUGO);
    }
    return stream;
  },
  close(stream) {
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(EBADF);
    }
    if (stream.getdents) stream.getdents = null;





    stream.node?.notifyListeners(POLLNVAL);
    try {
      if (stream.stream_ops.close) {
        stream.stream_ops.close(stream);
      }
    } catch (e) {
      throw e;
    } finally {
      FS.closeStream(stream.fd);
    }
    stream.fd = null;
  },
  isClosed(stream) {
    return stream.fd === null;
  },
  llseek(stream, offset, whence) {
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(EBADF);
    }
    if (!stream.seekable || !stream.stream_ops.llseek) {
      throw new FS.ErrnoError(ESPIPE);
    }
    if (whence != SEEK_SET && whence != SEEK_CUR && whence != SEEK_END) {
      throw new FS.ErrnoError(EINVAL);
    }
    stream.position = stream.stream_ops.llseek(stream, offset, whence);
    stream.ungotten = [];
    return stream.position;
  },
  read(stream, buffer, offset, length, position = undefined) {
    if (length < 0 || position < 0) {
      throw new FS.ErrnoError(EINVAL);
    }
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(EBADF);
    }
    if ((stream.flags & O_ACCMODE) === O_WRONLY) {
      throw new FS.ErrnoError(EBADF);
    }
    if (FS.isDir(stream.node.mode)) {
      throw new FS.ErrnoError(EISDIR);
    }
    if (!stream.stream_ops.read) {
      throw new FS.ErrnoError(EINVAL);
    }
    var seeking = typeof position !== "undefined";
    if (!seeking) {
      position = stream.position;
    } else if (!stream.seekable) {
      throw new FS.ErrnoError(ESPIPE);
    }
    var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
    if (!seeking) stream.position += bytesRead;
    return bytesRead;
  },
  write(stream, buffer, offset, length, position = undefined, canOwn = undefined) {
    if (length < 0 || position < 0) {
      throw new FS.ErrnoError(EINVAL);
    }
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(EBADF);
    }
    if ((stream.flags & O_ACCMODE) === O_RDONLY) {
      throw new FS.ErrnoError(EBADF);
    }
    if (FS.isDir(stream.node.mode)) {
      throw new FS.ErrnoError(EISDIR);
    }
    if (!stream.stream_ops.write) {
      throw new FS.ErrnoError(EINVAL);
    }
    if (stream.seekable && stream.flags & O_APPEND) {

      FS.llseek(stream, 0, SEEK_END);
    }
    var seeking = typeof position !== "undefined";
    if (!seeking) {
      position = stream.position;
    } else if (!stream.seekable) {
      throw new FS.ErrnoError(ESPIPE);
    }
    var bytesWritten = isUnityTelemetryPath(stream.path) ? length : stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
    if (!seeking) stream.position += bytesWritten;
    return bytesWritten;
  },
  mmap(stream, length, position, prot, flags) {






    if ((prot & PROT_WRITE) && !(flags & MAP_PRIVATE) && (stream.flags & O_ACCMODE) !== O_RDWR) {
      throw new FS.ErrnoError(EACCES);
    }
    if ((stream.flags & O_ACCMODE) === O_WRONLY) {
      throw new FS.ErrnoError(EACCES);
    }
    if (!stream.stream_ops.mmap) {
      throw new FS.ErrnoError(ENODEV);
    }
    if (!length) {
      throw new FS.ErrnoError(EINVAL);
    }
    return stream.stream_ops.mmap(stream, length, position, prot, flags);
  },
  msync(stream, buffer, offset, length, mmapFlags) {
    if (!stream.stream_ops.msync) {
      return 0;
    }
    return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
  },
  ioctl(stream, cmd, arg) {
    if (!stream.stream_ops.ioctl) {
      throw new FS.ErrnoError(ENOTTY);
    }
    return stream.stream_ops.ioctl(stream, cmd, arg);
  },
  readFile(path, opts = {}) {
    opts.flags ??= O_RDONLY;
    opts.encoding ??= "binary";
    if (opts.encoding !== "utf8" && opts.encoding !== "binary") {
      abort(`Invalid encoding type "${opts.encoding}"`);
    }
    var stream = FS.open(path, opts.flags);
    var stat = FS.stat(path);
    var length = stat.size;
    var buf = new Uint8Array(length);
    FS.read(stream, buf, 0, length, 0);
    if (opts.encoding === "utf8") {
      buf = UTF8ArrayToString(buf);
    }
    FS.close(stream);
    return buf;
  },
  writeFile(path, data, opts = {}) {
    opts.flags ??= O_TRUNC | O_CREAT | O_WRONLY;
    var stream = FS.open(path, opts.flags, opts.mode);
    data = FS_fileDataToTypedArray(data);
    FS.write(stream, data, 0, data.byteLength, undefined, opts.canOwn);
    FS.close(stream);
  },
  cwd: () => FS.currentPath,
  chdir(path) {
    var lookup = FS.lookupPath(path, {
      follow: true
    });
    if (lookup.node === null) {
      throw new FS.ErrnoError(ENOENT);
    }
    if (!FS.isDir(lookup.node.mode)) {
      throw new FS.ErrnoError(ENOTDIR);
    }
    var errCode = FS.nodePermissions(lookup.node, "x");
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    FS.currentPath = lookup.path;
  },
  createDefaultDirectories() {
    FS.mkdir("/tmp");
    FS.mkdir("/home");
    FS.mkdir("/home/web_user");
  },
  createDefaultDevices() {

    FS.mkdir("/dev");

    FS.registerDevice(FS.makedev(1, 3), {
      read: () => 0,
      write: (stream, buffer, offset, length, pos) => length,
      llseek: () => 0
    });
    FS.mkdev("/dev/null", FS.makedev(1, 3));



    TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
    TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
    FS.mkdev("/dev/tty", FS.makedev(5, 0));
    FS.mkdev("/dev/tty1", FS.makedev(6, 0));


    var randomBuffer = new Uint8Array(1024), randomLeft = 0;
    var randomByte = () => {
      if (!randomLeft) {
        randomFill(randomBuffer);
        randomLeft = randomBuffer.byteLength;
      }
      return randomBuffer[--randomLeft];
    };
    FS.createDevice("/dev", "random", randomByte);
    FS.createDevice("/dev", "urandom", randomByte);


    FS.mkdir("/dev/shm");
    FS.mkdir("/dev/shm/tmp");
  },
  createSpecialDirectories() {


    FS.mkdir("/proc");
    var proc_self = FS.mkdir("/proc/self");
    FS.mkdir("/proc/self/fd");
    FS.mount({
      mount() {
        var node = FS.createNode(proc_self, "fd", S_IFDIR | S_IRWXUGO, S_IXUGO);
        node.stream_ops = {
          llseek: MEMFS.stream_ops.llseek
        };
        node.node_ops = {
          lookup(parent, name) {
            var fd = +name;
            var stream = FS.getStreamChecked(fd);
            var ret = {
              parent: null,
              mount: {
                mountpoint: "fake"
              },
              node_ops: {
                readlink: () => stream.path
              },
              id: fd + 1
            };
            ret.parent = ret;

            return ret;
          },
          readdir() {
            return Array.from(FS.streams.entries()).filter(([k, v]) => v).map(([k, v]) => k.toString());
          }
        };
        return node;
      }
    }, {}, "/proc/self/fd");
  },
  createStandardStreams(input, output, error) {







    if (input) {
      FS.createDevice("/dev", "stdin", input);
    } else {
      FS.symlink("/dev/tty", "/dev/stdin");
    }
    if (output) {
      FS.createDevice("/dev", "stdout", null, output);
    } else {
      FS.symlink("/dev/tty", "/dev/stdout");
    }
    if (error) {
      FS.createDevice("/dev", "stderr", null, error);
    } else {
      FS.symlink("/dev/tty1", "/dev/stderr");
    }

    var stdin = FS.open("/dev/stdin", O_RDONLY);
    var stdout = FS.open("/dev/stdout", O_WRONLY);
    var stderr = FS.open("/dev/stderr", O_WRONLY);
  },
  staticInit() {
    FS.nameTable.length = 4096;
    FS.mount(MEMFS, {}, "/");
    FS.createDefaultDirectories();
    FS.createDefaultDevices();
    FS.createSpecialDirectories();
  },
  init(input = undefined, output = undefined, error = undefined) {
    FS.initialized = true;

    input ??= Module["stdin"];
    output ??= Module["stdout"];
    error ??= Module["stderr"];
    FS.createStandardStreams(input, output, error);
  },
  quit() {
    FS.initialized = false;


    for (var stream of FS.streams) {
      if (stream) {
        FS.close(stream);
      }
    }
  },
  analyzePath(path, dontResolveLastLink = false) {

    try {
      var lookup = FS.lookupPath(path, {
        follow: !dontResolveLastLink
      });
      path = lookup.path;
    } catch (e) {}
    var ret = {
      isRoot: false,
      exists: false,
      error: 0,
      name: null,
      path: null,
      object: null,
      parentExists: false,
      parentPath: null,
      parentObject: null
    };
    try {
      var lookup = FS.lookupPath(path, {
        parent: true
      });
      ret.parentExists = true;
      ret.parentPath = lookup.path;
      ret.parentObject = lookup.node;
      ret.name = PATH.basename(path);
      lookup = FS.lookupPath(path, {
        follow: !dontResolveLastLink
      });
      ret.exists = true;
      ret.path = lookup.path;
      ret.object = lookup.node;
      ret.name = lookup.node.name;
      ret.isRoot = lookup.path === "/";
    } catch (e) {
      ret.error = e.errno;
    }
    return ret;
  },
  createPath(parent, path, canRead = undefined, canWrite = undefined) {
    parent = typeof parent === "string" ? parent : FS.getPath(parent);
    var parts = path.split("/").reverse();
    while (parts.length) {
      var part = parts.pop();
      if (!part) continue;
      var current = PATH.join2(parent, part);
      try {
        FS.mkdir(current);
      } catch (e) {
        if (e.errno != EEXIST) throw e;
      }
      parent = current;
    }
    return current;
  },
  createFile(parent, name, properties, canRead = undefined, canWrite = undefined) {
    var path = PATH.join2(typeof parent === "string" ? parent : FS.getPath(parent), name);
    var mode = FS_getMode(canRead, canWrite);
    return FS.create(path, mode);
  },
  createDataFile(parent, name, data = undefined, canRead = undefined, canWrite = undefined, canOwn = undefined) {
    var path = name;
    if (parent) {
      parent = typeof parent === "string" ? parent : FS.getPath(parent);
      path = name ? PATH.join2(parent, name) : parent;
    }
    var mode = FS_getMode(canRead, canWrite);
    var node = FS.create(path, mode);
    if (data) {
      data = FS_fileDataToTypedArray(data);

      FS.chmod(node, mode | S_IWUGO);
      var stream = FS.open(node, O_TRUNC | O_CREAT | O_WRONLY);
      FS.write(stream, data, 0, data.length, 0, canOwn);
      FS.close(stream);
      FS.chmod(node, mode);
    }
  },
  createDevice(parent, name, input = undefined, output = undefined) {
    var path = PATH.join2(typeof parent === "string" ? parent : FS.getPath(parent), name);
    var mode = FS_getMode(!!input, !!output);
    FS.createDevice.major ??= 64;
    var dev = FS.makedev(FS.createDevice.major++, 0);


    FS.registerDevice(dev, {
      open(stream) {
        stream.seekable = false;
      },
      close(stream) {

        if (output?.buffer?.length) {
          output(10);
        }
      },
      read(stream, buffer, offset, length, pos) {
        var bytesRead = 0;
        for (var i = 0; i < length; i++) {
          var result;
          try {
            result = input();
          } catch (e) {
            throw new FS.ErrnoError(EIO);
          }
          if (result === undefined && !bytesRead) {
            throw new FS.ErrnoError(EAGAIN);
          }
          if (result === null || result === undefined) break;
          bytesRead++;
          buffer[offset + i] = result;
        }
        if (bytesRead) {
          stream.node.atime = Date.now();
        }
        return bytesRead;
      },
      write(stream, buffer, offset, length, pos) {
        for (var i = 0; i < length; i++) {
          try {
            output(buffer[offset + i]);
          } catch (e) {
            throw new FS.ErrnoError(EIO);
          }
        }
        if (length) {
          stream.node.mtime = stream.node.ctime = Date.now();
        }
        return i;
      }
    });
    return FS.mkdev(path, mode, dev);
  },
  forceLoadFile(obj) {
    if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
    if (globalThis.XMLHttpRequest) {
      abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    } else {

      try {
        obj.contents = readBinary(obj.url);
      } catch (e) {
        throw new FS.ErrnoError(EIO);
      }
    }
  },
  createLazyFile(parent, name, url, canRead = undefined, canWrite = undefined) {


    class LazyUint8Array {
      lengthKnown=false;
      chunks=[];

      get(idx) {
        if (idx > this.length - 1 || idx < 0) {
          return undefined;
        }
        var chunkOffset = idx % this.chunkSize;
        var chunkNum = (idx / this.chunkSize) | 0;
        return this.getter(chunkNum)[chunkOffset];
      }
      setDataGetter(getter) {
        this.getter = getter;
      }
      cacheLength() {

        var xhr = new XMLHttpRequest;
        xhr.open("HEAD", url, false);
        xhr.send(null);
        if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
        var datalength = Number(xhr.getResponseHeader("Content-length"));
        var header;
        var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
        var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
        var chunkSize = 1024 * 1024;

        if (!hasByteServing) chunkSize = datalength;

        var doXHR = (from, to) => {
          if (from > to) abort(`invalid range (${from}, ${to}) or no bytes requested!`);
          if (to > datalength - 1) abort(`only ${datalength} bytes available! programmer error!`);

          var xhr = new XMLHttpRequest;
          xhr.open("GET", url, false);
          if (datalength !== chunkSize) xhr.setRequestHeader("Range", `bytes=${from}-${to}`);

          xhr.responseType = "arraybuffer";
          if (xhr.overrideMimeType) {
            xhr.overrideMimeType("text/plain; charset=x-user-defined");
          }
          xhr.send(null);
          if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
          if (xhr.response !== undefined) {
            return new Uint8Array(  (xhr.response || []));
          }
          return intArrayFromString(xhr.responseText ?? "", true);
        };
        var lazyArray = this;
        lazyArray.setDataGetter(chunkNum => {
          var start = chunkNum * chunkSize;
          var end = (chunkNum + 1) * chunkSize - 1;

          end = Math.min(end, datalength - 1);

          if (typeof lazyArray.chunks[chunkNum] === "undefined") {
            lazyArray.chunks[chunkNum] = doXHR(start, end);
          }
          if (typeof lazyArray.chunks[chunkNum] === "undefined") abort("doXHR failed!");
          return lazyArray.chunks[chunkNum];
        });
        if (usesGzip || !datalength) {

          chunkSize = datalength = 1;

          datalength = this.getter(0).length;
          chunkSize = datalength;
          out("LazyFiles on gzip forces download of the whole file when length is accessed");
        }
        this._length = datalength;
        this._chunkSize = chunkSize;
        this.lengthKnown = true;
      }
      get length() {
        if (!this.lengthKnown) {
          this.cacheLength();
        }
        return this._length;
      }
      get chunkSize() {
        if (!this.lengthKnown) {
          this.cacheLength();
        }
        return this._chunkSize;
      }
    }
    if (globalThis.XMLHttpRequest) {
      if (!ENVIRONMENT_IS_WORKER) abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
      var lazyArray = new LazyUint8Array;
      var properties = {
        isDevice: false,
        contents: lazyArray
      };
    } else {
      var properties = {
        isDevice: false,
        url
      };
    }
    var node = FS.createFile(parent, name, properties, canRead, canWrite);



    if (properties.contents) {
      node.contents = properties.contents;
    } else if (properties.url) {
      node.contents = null;
      node.url = properties.url;
    }

    Object.defineProperties(node, {
      usedBytes: {
        get: function() {
          return this.contents.length;
        }
      }
    });

    var stream_ops = {};
    for (const [key, fn] of Object.entries(node.stream_ops)) {
      stream_ops[key] = (...args) => {
        FS.forceLoadFile(node);
        return fn(...args);
      };
    }
    function writeChunks(stream, buffer, offset, length, position) {
      var contents = stream.node.contents;
      if (position >= contents.length) return 0;
      var size = Math.min(contents.length - position, length);
      if (contents.slice) {

        for (var i = 0; i < size; i++) {
          buffer[offset + i] = contents[position + i];
        }
      } else {
        for (var i = 0; i < size; i++) {

          buffer[offset + i] = contents.get(position + i);
        }
      }
      return size;
    }

    stream_ops.read = (stream, buffer, offset, length, position) => {
      FS.forceLoadFile(node);
      return writeChunks(stream, buffer, offset, length, position);
    };

    stream_ops.mmap = (stream, length, position, prot, flags) => {
      FS.forceLoadFile(node);
      var ptr = mmapAlloc(length);
      if (!ptr) {
        throw new FS.ErrnoError(ENOMEM);
      }
      writeChunks(stream, (growMemViews(), HEAP8), ptr, length, position);
      return {
        ptr,
        allocated: true
      };
    };
    node.stream_ops = stream_ops;
    return node;
  }
};

const AT_FDCWD = -100;

  var HEAPU32;

var SYSCALLS = {
  currentUmask: 18,
  calculateAt(dirfd, path, allowEmpty = false) {
    if (PATH.isAbs(path)) {
      return path;
    }

    var dir;
    if (dirfd === AT_FDCWD) {
      dir = FS.cwd();
    } else {
      var dirstream = SYSCALLS.getStreamFromFD(dirfd);
      dir = dirstream.path;
    }
    if (path.length == 0) {
      if (!allowEmpty) {
        throw new FS.ErrnoError(ENOENT);
      }
      return dir;
    }
    return dir + "/" + path;
  },
  writeStat(buf, stat) {
    (growMemViews(), HEAPU32)[((buf) / 4)] = stat.dev;
    (growMemViews(), HEAPU32)[(((buf) + (4)) / 4)] = stat.mode;
    (growMemViews(), HEAPU64)[(((buf) + (8)) / 8)] = BigInt(stat.nlink);
    (growMemViews(), HEAPU32)[(((buf) + (16)) / 4)] = stat.uid;
    (growMemViews(), HEAPU32)[(((buf) + (20)) / 4)] = stat.gid;
    (growMemViews(), HEAPU32)[(((buf) + (24)) / 4)] = stat.rdev;
    (growMemViews(), HEAP64)[(((buf) + (32)) / 8)] = BigInt(stat.size);
    (growMemViews(), HEAP32)[(((buf) + (40)) / 4)] = 4096;
    (growMemViews(), HEAP32)[(((buf) + (44)) / 4)] = stat.blocks;
    var atime = stat.atime.getTime();
    var mtime = stat.mtime.getTime();
    var ctime = stat.ctime.getTime();
    (growMemViews(), HEAP64)[(((buf) + (48)) / 8)] = BigInt(Math.floor(atime / 1e3));
    (growMemViews(), HEAPU64)[(((buf) + (56)) / 8)] = BigInt((atime % 1e3) * 1e3 * 1e3);
    (growMemViews(), HEAP64)[(((buf) + (64)) / 8)] = BigInt(Math.floor(mtime / 1e3));
    (growMemViews(), HEAPU64)[(((buf) + (72)) / 8)] = BigInt((mtime % 1e3) * 1e3 * 1e3);
    (growMemViews(), HEAP64)[(((buf) + (80)) / 8)] = BigInt(Math.floor(ctime / 1e3));
    (growMemViews(), HEAPU64)[(((buf) + (88)) / 8)] = BigInt((ctime % 1e3) * 1e3 * 1e3);
    (growMemViews(), HEAP64)[(((buf) + (96)) / 8)] = BigInt(stat.ino);
    return 0;
  },
  writeStatFs(buf, stats) {
    (growMemViews(), HEAPU32)[(((buf) + (8)) / 4)] = stats.bsize;
    (growMemViews(), HEAPU32)[(((buf) + (72)) / 4)] = stats.bsize;
    (growMemViews(), HEAP64)[(((buf) + (16)) / 8)] = BigInt(stats.blocks);
    (growMemViews(), HEAP64)[(((buf) + (24)) / 8)] = BigInt(stats.bfree);
    (growMemViews(), HEAP64)[(((buf) + (32)) / 8)] = BigInt(stats.bavail);
    (growMemViews(), HEAP64)[(((buf) + (40)) / 8)] = BigInt(stats.files);
    (growMemViews(), HEAP64)[(((buf) + (48)) / 8)] = BigInt(stats.ffree);
    (growMemViews(), HEAPU32)[(((buf) + (56)) / 4)] = stats.fsid;
    (growMemViews(), HEAPU32)[(((buf) + (80)) / 4)] = stats.flags;

    (growMemViews(), HEAPU32)[(((buf) + (64)) / 4)] = stats.namelen;
  },
  doMsync(addr, stream, len, flags, offset) {
    if (!FS.isFile(stream.node.mode)) {
      throw new FS.ErrnoError(ENODEV);
    }
    if (flags & MAP_PRIVATE) {

      return 0;
    }
    var buffer = (growMemViews(), HEAPU8).subarray(addr, addr + len);
    FS.msync(stream, buffer, offset, len, flags);
  },
  getStreamFromFD(fd) {
    var stream = FS.getStreamChecked(fd);
    return stream;
  },
  varargs: undefined,
  getStr(ptr) {
    var ret = UTF8ToString(ptr);
    return ret;
  }
};

function ___syscall_chdir(path) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(3, 0, 1, path);
  path = bigintToI53Checked(path);
  try {
    path = SYSCALLS.getStr(path);
    FS.chdir(path);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_dup(fd) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(4, 0, 1, fd);
  try {
    var old = SYSCALLS.getStreamFromFD(fd);
    return FS.dupStream(old).fd;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const O_CLOEXEC = 524288;

function ___syscall_dup3(fd, newfd, flags) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(5, 0, 1, fd, newfd, flags);
  try {
    if (fd === newfd) return -EINVAL;
    if (flags & ~O_CLOEXEC) return -EINVAL;
    var old = SYSCALLS.getStreamFromFD(fd);

    if (newfd < 0 || newfd >= FS_MAX_OPEN_FDS) return -EBADF;
    var existing = FS.getStream(newfd);
    if (existing) FS.close(existing);
    var stream = FS.dupStream(old, newfd);
    if (flags & O_CLOEXEC) {
      stream.flags |= O_CLOEXEC;
    }
    return stream.fd;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const R_OK = 4;

const S_IRWXO = 7;

const W_OK = 2;

const X_OK = 1;

function ___syscall_faccessat(dirfd, path, amode, flags) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(6, 0, 1, dirfd, path, amode, flags);
  path = bigintToI53Checked(path);
  try {
    path = SYSCALLS.getStr(path);
    path = SYSCALLS.calculateAt(dirfd, path);
    if (amode & ~S_IRWXO) {

      return -EINVAL;
    }
    var lookup = FS.lookupPath(path, {
      follow: true
    });
    var node = lookup.node;
    if (!node) {
      return -ENOENT;
    }
    var perms = "";
    if (amode & R_OK) perms += "r";
    if (amode & W_OK) perms += "w";
    if (amode & X_OK) perms += "x";
    if (perms && FS.nodePermissions(node, perms)) {
      return -EACCES;
    }
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const F_DUPFD = 0;

const F_GETFD = 1;

const F_GETFL = 3;

const F_GETLK = 5;

const F_SETFD = 2;

const F_SETFL = 4;

const F_SETLK = 6;

const F_SETLKW = 7;

const F_UNLCK = 2;

  var HEAP16;

const O_ASYNC = 8192;

const O_DIRECT = 16384;

const O_NOATIME = 262144;

const O_NONBLOCK = 2048;

var syscallGetVarargI = () => {

  var ret = (growMemViews(), HEAP32)[((+SYSCALLS.varargs) / 4)];
  SYSCALLS.varargs += 4;
  return ret;
};

var syscallGetVarargP = () => {
  var ret = Number((growMemViews(), HEAPU64)[((SYSCALLS.varargs) / 8)]);
  SYSCALLS.varargs += 8;
  return ret;
};

function ___syscall_fcntl64(fd, cmd, varargs) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(7, 0, 1, fd, cmd, varargs);
  varargs = bigintToI53Checked(varargs);
  SYSCALLS.varargs = varargs;
  try {
    var stream = SYSCALLS.getStreamFromFD(fd);
    switch (cmd) {
     case F_DUPFD:
      {
        var arg = syscallGetVarargI();
        if (arg < 0) {
          return -EINVAL;
        }
        while (FS.streams[arg]) {
          arg++;
        }
        var newStream;
        newStream = FS.dupStream(stream, arg);
        return newStream.fd;
      }

     case F_GETFD:
     case F_SETFD:
      return 0;


      case F_GETFL:
      return stream.flags;

     case F_SETFL:
      {
        var arg = syscallGetVarargI();
        var mask = O_APPEND | O_ASYNC | O_DIRECT | O_NOATIME | O_NONBLOCK;
        stream.flags = (stream.flags & ~mask) | (arg & mask);
        return 0;
      }

     case F_GETLK:
      {
        var arg = syscallGetVarargP();
        var offset = 0;

        (growMemViews(), HEAP16)[(((arg) + (offset)) / 2)] = F_UNLCK;
        return 0;
      }

     case F_SETLK:
     case F_SETLKW:




      return 0;
    }
    return -EINVAL;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_fstat64(fd, buf) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(8, 0, 1, fd, buf);
  buf = bigintToI53Checked(buf);
  try {
    return SYSCALLS.writeStat(buf, FS.fstat(fd));
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_ftruncate64(fd, length) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(9, 0, 1, fd, length);
  length = bigintToI53Checked(length);
  try {
    if (isNaN(length)) return -EFBIG;
    FS.ftruncate(fd, length);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const ERANGE = 68;

var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, (growMemViews(),
HEAPU8), outPtr, maxBytesToWrite);

function ___syscall_getcwd(buf, size) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(10, 0, 1, buf, size);
  buf = bigintToI53Checked(buf);
  size = bigintToI53Checked(size);
  try {
    if (!size) return -EINVAL;
    var cwd = FS.cwd();
    var cwdLengthInBytes = lengthBytesUTF8(cwd) + 1;
    if (size < cwdLengthInBytes) return -ERANGE;
    stringToUTF8(cwd, buf, size);
    return cwdLengthInBytes;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const DT_CHR = 2;

const DT_DIR = 4;

const DT_LNK = 10;

const DT_REG = 8;

function ___syscall_getdents64(fd, dirp, count) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(11, 0, 1, fd, dirp, count);
  dirp = bigintToI53Checked(dirp);
  count = bigintToI53Checked(count);
  try {
    var stream = SYSCALLS.getStreamFromFD(fd);
    stream.getdents ||= FS.readdir(stream.path);
    var struct_size = 280;
    var pos = 0;
    var off = FS.llseek(stream, 0, SEEK_CUR);
    var startIdx = Math.floor(off / struct_size);
    var endIdx = Math.min(stream.getdents.length, startIdx + Math.floor(count / struct_size));
    for (var idx = startIdx; idx < endIdx; idx++) {
      var id;
      var type;
      var name = stream.getdents[idx];
      if (name === ".") {
        id = stream.node.id;
        type = DT_DIR;
      } else if (name === "..") {
        var lookup = FS.lookupPath(stream.path, {
          parent: true
        });
        id = lookup.node.id;
        type = DT_DIR;
      } else {
        var child;
        try {
          child = FS.lookupNode(stream.node, name);
        } catch (e) {


          if (e?.errno === EINVAL) {
            continue;
          }
          throw e;
        }
        id = child.id;
        type = FS.isChrdev(child.mode) ? DT_CHR :
        FS.isDir(child.mode) ? DT_DIR :
        FS.isLink(child.mode) ? DT_LNK :
        DT_REG;
      }
      (growMemViews(), HEAP64)[((dirp + pos) / 8)] = BigInt(id);
      (growMemViews(), HEAP64)[(((dirp + pos) + (8)) / 8)] = BigInt((idx + 1) * struct_size);
      (growMemViews(), HEAP16)[(((dirp + pos) + (16)) / 2)] = 280;
      (growMemViews(), HEAP8)[(dirp + pos) + (18)] = type;
      stringToUTF8(name, dirp + pos + 19, NAME_MAX + 1);
      pos += struct_size;
    }
    FS.llseek(stream, idx * struct_size, SEEK_SET);
    return pos;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const FIONBIO = 21537;

const FIONREAD = 21531;

const NCCS = 32;

const TCFLSH = 21515;

const TCGETA = 21509;

const TCGETS = 21505;

const TCSETA = 21510;

const TCSETAF = 21512;

const TCSETAW = 21511;

const TCSETS = 21506;

const TCSETSF = 21508;

const TCSETSW = 21507;

const TIOCGPGRP = 21519;

const TIOCGWINSZ = 21523;

const TIOCSPGRP = 21520;

const TIOCSWINSZ = 21524;

function ___syscall_ioctl(fd, op, varargs) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(12, 0, 1, fd, op, varargs);
  varargs = bigintToI53Checked(varargs);
  SYSCALLS.varargs = varargs;
  try {
    var stream = SYSCALLS.getStreamFromFD(fd);
    switch (op) {
     case TCGETA:
      {
        if (!stream.tty) return -ENOTTY;
        return 0;
      }

     case TCGETS:
      {
        if (!stream.tty) return -ENOTTY;
        if (stream.tty.ops.ioctl_tcgets) {
          var termios = stream.tty.ops.ioctl_tcgets(stream);
          var argp = syscallGetVarargP();
          (growMemViews(), HEAP32)[((argp) / 4)] = termios.c_iflag || 0;
          (growMemViews(), HEAP32)[(((argp) + (4)) / 4)] = termios.c_oflag || 0;
          (growMemViews(), HEAP32)[(((argp) + (8)) / 4)] = termios.c_cflag || 0;
          (growMemViews(), HEAP32)[(((argp) + (12)) / 4)] = termios.c_lflag || 0;
          for (var i = 0; i < NCCS; i++) {
            (growMemViews(), HEAP8)[(argp + i) + (17)] = termios.c_cc[i] || 0;
          }
          return 0;
        }
        return 0;
      }

     case TCSETA:
     case TCSETAW:
     case TCSETAF:
      {
        if (!stream.tty) return -ENOTTY;
        return 0;
      }

     case TCSETS:
     case TCSETSW:
     case TCSETSF:
      {
        if (!stream.tty) return -ENOTTY;
        if (stream.tty.ops.ioctl_tcsets) {
          var argp = syscallGetVarargP();
          var c_iflag = (growMemViews(), HEAP32)[((argp) / 4)];
          var c_oflag = (growMemViews(), HEAP32)[(((argp) + (4)) / 4)];
          var c_cflag = (growMemViews(), HEAP32)[(((argp) + (8)) / 4)];
          var c_lflag = (growMemViews(), HEAP32)[(((argp) + (12)) / 4)];
          var c_cc = [];
          for (var i = 0; i < NCCS; i++) {
            c_cc.push((growMemViews(), HEAP8)[(argp + i) + (17)]);
          }
          return stream.tty.ops.ioctl_tcsets(stream.tty, op, {
            c_iflag,
            c_oflag,
            c_cflag,
            c_lflag,
            c_cc
          });
        }
        return 0;
      }

     case TIOCGPGRP:
      {
        if (!stream.tty) return -ENOTTY;
        var argp = syscallGetVarargP();
        (growMemViews(), HEAP32)[((argp) / 4)] = 0;
        return 0;
      }

     case TIOCSPGRP:
      {
        if (!stream.tty) return -ENOTTY;
        return -EINVAL;
      }

     case FIONBIO:
     case FIONREAD:
      {
        var argp = syscallGetVarargP();
        return FS.ioctl(stream, op, argp);
      }

     case TIOCGWINSZ:
      {


        if (!stream.tty) return -ENOTTY;
        if (stream.tty.ops.ioctl_tiocgwinsz) {
          var winsize = stream.tty.ops.ioctl_tiocgwinsz(stream.tty);
          var argp = syscallGetVarargP();
          (growMemViews(), HEAP16)[((argp) / 2)] = winsize[0];
          (growMemViews(), HEAP16)[(((argp) + (2)) / 2)] = winsize[1];
        }
        return 0;
      }

     case TIOCSWINSZ:
      {



        if (!stream.tty) return -ENOTTY;
        return 0;
      }

     case TCFLSH:
      {
        if (!stream.tty) return -ENOTTY;
        return 0;
      }

     default:
      return -EINVAL;
    }
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_lstat64(path, buf) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(13, 0, 1, path, buf);
  path = bigintToI53Checked(path);
  buf = bigintToI53Checked(buf);
  try {
    path = SYSCALLS.getStr(path);
    return SYSCALLS.writeStat(buf, FS.lstat(path));
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_mkdirat(dirfd, path, mode) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(14, 0, 1, dirfd, path, mode);
  path = bigintToI53Checked(path);
  try {
    path = SYSCALLS.getStr(path);
    path = SYSCALLS.calculateAt(dirfd, path);
    mode &= ~SYSCALLS.currentUmask;
    FS.mkdir(path, mode);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const AT_EMPTY_PATH = 4096;

const AT_NO_AUTOMOUNT = 2048;

const AT_SYMLINK_NOFOLLOW = 256;

function ___syscall_newfstatat(dirfd, path, buf, flags) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(15, 0, 1, dirfd, path, buf, flags);
  path = bigintToI53Checked(path);
  buf = bigintToI53Checked(buf);
  try {
    path = SYSCALLS.getStr(path);
    var nofollow = flags & AT_SYMLINK_NOFOLLOW;
    var allowEmpty = flags & AT_EMPTY_PATH;
    flags = flags & (~(AT_SYMLINK_NOFOLLOW | AT_EMPTY_PATH | AT_NO_AUTOMOUNT));
    path = SYSCALLS.calculateAt(dirfd, path, allowEmpty);
    return SYSCALLS.writeStat(buf, nofollow ? FS.lstat(path) : FS.stat(path));
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_openat(dirfd, path, flags, varargs) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(16, 0, 1, dirfd, path, flags, varargs);
  path = bigintToI53Checked(path);
  varargs = bigintToI53Checked(varargs);
  SYSCALLS.varargs = varargs;
  try {
    path = SYSCALLS.getStr(path);
    path = SYSCALLS.calculateAt(dirfd, path);
    var mode = varargs ? syscallGetVarargI() : 0;
    if (flags & O_CREAT) {
      mode &= ~SYSCALLS.currentUmask;
    }
    return FS.open(path, flags, mode).fd;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_readlinkat(dirfd, path, buf, bufsize) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(17, 0, 1, dirfd, path, buf, bufsize);
  path = bigintToI53Checked(path);
  buf = bigintToI53Checked(buf);
  bufsize = bigintToI53Checked(bufsize);
  try {
    path = SYSCALLS.getStr(path);
    path = SYSCALLS.calculateAt(dirfd, path);
    if (bufsize <= 0) return -EINVAL;
    var ret = FS.readlink(path);
    var len = Math.min(bufsize, lengthBytesUTF8(ret));
    var endChar = (growMemViews(), HEAP8)[buf + len];
    stringToUTF8(ret, buf, bufsize + 1);


    (growMemViews(), HEAP8)[buf + len] = endChar;
    return len;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_renameat(olddirfd, oldpath, newdirfd, newpath) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(18, 0, 1, olddirfd, oldpath, newdirfd, newpath);
  oldpath = bigintToI53Checked(oldpath);
  newpath = bigintToI53Checked(newpath);
  try {
    oldpath = SYSCALLS.getStr(oldpath);
    newpath = SYSCALLS.getStr(newpath);
    oldpath = SYSCALLS.calculateAt(olddirfd, oldpath);
    newpath = SYSCALLS.calculateAt(newdirfd, newpath);
    FS.rename(oldpath, newpath);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_rmdir(path) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(19, 0, 1, path);
  path = bigintToI53Checked(path);
  try {
    path = SYSCALLS.getStr(path);
    FS.rmdir(path);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

function ___syscall_stat64(path, buf) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(20, 0, 1, path, buf);
  path = bigintToI53Checked(path);
  buf = bigintToI53Checked(buf);
  try {
    path = SYSCALLS.getStr(path);
    return SYSCALLS.writeStat(buf, FS.stat(path));
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

const EFAULT = 21;

function ___syscall_uname(buf) {
  buf = bigintToI53Checked(buf);
  if (!buf) {
    return -EFAULT;
  }
  var copyString = (offset, value) => stringToUTF8(value, buf + offset, 65);
  copyString(0, "Emscripten");
  copyString(65, "emscripten");
  copyString(130, "7.0.1");
  copyString(195, "#1");
  copyString(260, "wasm64");
  return 0;
}

const AT_REMOVEDIR = 512;

function ___syscall_unlinkat(dirfd, path, flags) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(21, 0, 1, dirfd, path, flags);
  path = bigintToI53Checked(path);
  try {
    path = SYSCALLS.getStr(path);
    path = SYSCALLS.calculateAt(dirfd, path);
    if (!flags) {
      FS.unlink(path);
    } else if (flags === AT_REMOVEDIR) {
      FS.rmdir(path);
    } else {
      return -EINVAL;
    }
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return -e.errno;
  }
}

var __abort_js = () => abort("");

function __emscripten_init_main_thread_js(tb) {
  tb = bigintToI53Checked(tb);
  var can_block = !ENVIRONMENT_IS_WEB;

  try {
    Atomics.wait((growMemViews(), HEAP32), 0, 0, 0);
    can_block = true;
  } catch (e) {}



  __emscripten_thread_init(tb,   !ENVIRONMENT_IS_WORKER,   1, can_block,   4194304,   false);
  PThread.threadInitTLS();
}

function __emscripten_notify_mailbox_postmessage(targetThread, currThreadId) {
  targetThread = bigintToI53Checked(targetThread);
  currThreadId = bigintToI53Checked(currThreadId);
  if (targetThread == currThreadId) {
    setTimeout(checkMailbox);
  } else if (ENVIRONMENT_IS_PTHREAD) {
    postMessage({
      targetThread,
      cmd: CMD_CHECK_MAILBOX
    });
  } else {
    var worker = PThread.pthreads[targetThread];
    if (!worker) {
      return;
    }
    worker.postMessage({
      cmd: CMD_CHECK_MAILBOX
    });
  }
}

var __emscripten_proxied_gl_context_activated_from_main_browser_thread = contextHandle => {
  GLctx = Module["ctx"] = GL.currentContext = contextHandle;
  GL.currentContextIsProxied = true;
};

var proxiedJSCallArgs = [];

function __emscripten_receive_on_main_thread_js(funcIndex, emAsmAddr, callingThread, bufSize, args, ctx, ctxArgs) {
  emAsmAddr = bigintToI53Checked(emAsmAddr);
  callingThread = bigintToI53Checked(callingThread);
  args = bigintToI53Checked(args);
  ctx = bigintToI53Checked(ctx);
  ctxArgs = bigintToI53Checked(ctxArgs);




  proxiedJSCallArgs.length = 0;
  var b = ((args) / 8);
  var end = ((args + bufSize) / 8);
  while (b < end) {
    var arg;
    if ((growMemViews(), HEAP64)[b++]) {

      arg = (growMemViews(), HEAP64)[b++];
    } else {

      arg = (growMemViews(), HEAPF64)[b++];
    }
    proxiedJSCallArgs.push(arg);
  }

  var func = emAsmAddr ? ASM_CONSTS[emAsmAddr] : proxiedFunctionTable[funcIndex];
  PThread.currentProxiedOperationCallerThread = callingThread;
  var rtn = func(...proxiedJSCallArgs);
  PThread.currentProxiedOperationCallerThread = 0;


  var coerceRtn = rtn => typeof rtn === "bigint" ? bigintToI53Checked(rtn) : rtn;
  if (ctx) {


    Promise.resolve(rtn).then(resolvedRtn => __emscripten_run_js_on_main_thread_done(ctx, ctxArgs, coerceRtn(resolvedRtn), true), () => __emscripten_run_js_on_main_thread_done(ctx, ctxArgs, 0, false));
    return;
  }
  rtn = coerceRtn(rtn);
  return rtn;
}

function __emscripten_thread_cleanup(thread) {
  thread = bigintToI53Checked(thread);





  if (!ENVIRONMENT_IS_PTHREAD) cleanupThread(thread); else postMessage({
    cmd: CMD_CLEANUP_THREAD,
    thread
  });
}

function __emscripten_thread_set_strongref(thread) {
  thread = bigintToI53Checked(thread);





  if (ENVIRONMENT_IS_NODE) {
    var worker = PThread.pthreads[thread];
    worker.ref();



    worker.strongref = 1;
  }
}

const EMSCRIPTEN_RESULT_INVALID_TARGET = -3;

const EMSCRIPTEN_RESULT_SUCCESS = 0;

var __emscripten_webgl_do_commit_frame = () => {
  if (!GL.currentContext || !GL.currentContext.GLctx) {
    return EMSCRIPTEN_RESULT_INVALID_TARGET;
  }
  if (GL.currentContext.defaultFbo) {
    GL.blitOffscreenFramebuffer(GL.currentContext);
    return EMSCRIPTEN_RESULT_SUCCESS;
  }
  if (!GL.currentContext.attributes.explicitSwapControl) {
    return EMSCRIPTEN_RESULT_INVALID_TARGET;
  }



  return EMSCRIPTEN_RESULT_SUCCESS;
};

const EMSCRIPTEN_WEBGL_CONTEXT_PROXY_ALWAYS = 2;

const EMSCRIPTEN_WEBGL_CONTEXT_PROXY_FALLBACK = 1;

const EMSCRIPTEN_EVENT_TARGET_WINDOW = 2;

var maybeCStringToJsString = cString => cString > EMSCRIPTEN_EVENT_TARGET_WINDOW ? UTF8ToString(cString) : cString;

  var specialHTMLTargets = [ 0, globalThis.document ?? 0, globalThis.window ?? 0 ];

var findCanvasEventTarget = target => {
  target = maybeCStringToJsString(target);









  return GL.offscreenCanvases[target.slice(1)] || (target == "canvas" && Object.values(GL.offscreenCanvases)[0]) || specialHTMLTargets[target] || globalThis.document?.querySelector(target);
};

var webglPowerPreferences = [ "default", "low-power", "high-performance" ];

function __emscripten_webgl_create_context_proxied(target, attributes) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(22, 0, 1, target, attributes);
  return __emscripten_webgl_do_create_context(target, attributes);
}

var _emscripten_supports_offscreencanvas = () =>

typeof OffscreenCanvas !== "undefined";

function __emscripten_webgl_do_create_context(target, attributes) {
  target = bigintToI53Checked(target);
  attributes = bigintToI53Checked(attributes);
  var ret = ((() => {
    var attr32 = ((attributes) / 4);
    var powerPreference = (growMemViews(), HEAP32)[attr32 + (8 >> 2)];
    var contextAttributes = {
      "alpha": !!(growMemViews(), HEAP8)[attributes + 0],
      "depth": !!(growMemViews(), HEAP8)[attributes + 1],
      "stencil": !!(growMemViews(), HEAP8)[attributes + 2],
      "antialias": !!(growMemViews(), HEAP8)[attributes + 3],
      "premultipliedAlpha": !!(growMemViews(), HEAP8)[attributes + 4],
      "preserveDrawingBuffer": !!(growMemViews(), HEAP8)[attributes + 5],
      "powerPreference": webglPowerPreferences[powerPreference],
      "failIfMajorPerformanceCaveat": !!(growMemViews(), HEAP8)[attributes + 12],
      "desynchronized": !!(growMemViews(), HEAP8)[attributes + 33],

      majorVersion: (growMemViews(), HEAP32)[attr32 + (16 >> 2)],
      minorVersion: (growMemViews(), HEAP32)[attr32 + (20 >> 2)],
      enableExtensionsByDefault: (growMemViews(), HEAP8)[attributes + 24],
      explicitSwapControl: (growMemViews(), HEAP8)[attributes + 25],
      proxyContextToMainThread: (growMemViews(), HEAP32)[attr32 + (28 >> 2)],
      renderViaOffscreenBackBuffer: (growMemViews(), HEAP8)[attributes + 32]
    };
    var canvas = findCanvasEventTarget(target);

    if (ENVIRONMENT_IS_PTHREAD) {
      if (contextAttributes.proxyContextToMainThread === EMSCRIPTEN_WEBGL_CONTEXT_PROXY_ALWAYS || (!canvas && contextAttributes.proxyContextToMainThread === EMSCRIPTEN_WEBGL_CONTEXT_PROXY_FALLBACK)) {




        if (!_emscripten_supports_offscreencanvas()) {
          (growMemViews(), HEAP8)[(attributes) + (32)] = 1;
          (growMemViews(), HEAP8)[(attributes) + (5)] = 1;
        }
        return __emscripten_webgl_create_context_proxied(target, attributes);
      }
    }
    if (!canvas) {
      return 0;
    }
    if (canvas.offscreenCanvas) canvas = canvas.offscreenCanvas;
    if (contextAttributes.explicitSwapControl) {
      var supportsOffscreenCanvas = canvas.transferControlToOffscreen || (_emscripten_supports_offscreencanvas() && canvas instanceof OffscreenCanvas);
      if (!supportsOffscreenCanvas) {
        if (!contextAttributes.renderViaOffscreenBackBuffer) {
          contextAttributes.renderViaOffscreenBackBuffer = true;
        }
      }
      if (canvas.transferControlToOffscreen) {
        if (!canvas.controlTransferredOffscreen) {
          GL.offscreenCanvases[canvas.id] = {
            offscreenCanvas: canvas.transferControlToOffscreen(),
            id: canvas.id
          };
          canvas.controlTransferredOffscreen = true;
        } else if (!GL.offscreenCanvases[canvas.id]) {
          return 0;
        }
        canvas = GL.offscreenCanvases[canvas.id].offscreenCanvas;
      }
    }
    var contextHandle = GL.createContext(canvas, contextAttributes);
    return contextHandle;
  }))();
  return BigInt(ret);
}

const EMSCRIPTEN_RESULT_INVALID_PARAM = -5;

function __emscripten_webgl_make_context_current_calling_thread(contextHandle) {
  contextHandle = bigintToI53Checked(contextHandle);
  var success = GL.makeContextCurrent(contextHandle);
  if (success) GL.currentContextIsProxied = false;

  return success ? EMSCRIPTEN_RESULT_SUCCESS : EMSCRIPTEN_RESULT_INVALID_PARAM;
}

function __gmtime_js(time, tmPtr) {
  time = bigintToI53Checked(time);
  tmPtr = bigintToI53Checked(tmPtr);
  var date = new Date(time * 1e3);
  if (isNaN(date.getTime())) {
    return 1;
  }
  (growMemViews(), HEAP32)[((tmPtr) / 4)] = date.getUTCSeconds();
  (growMemViews(), HEAP32)[(((tmPtr) + (4)) / 4)] = date.getUTCMinutes();
  (growMemViews(), HEAP32)[(((tmPtr) + (8)) / 4)] = date.getUTCHours();
  (growMemViews(), HEAP32)[(((tmPtr) + (12)) / 4)] = date.getUTCDate();
  (growMemViews(), HEAP32)[(((tmPtr) + (16)) / 4)] = date.getUTCMonth();
  (growMemViews(), HEAP32)[(((tmPtr) + (20)) / 4)] = date.getUTCFullYear() - 1900;
  (growMemViews(), HEAP32)[(((tmPtr) + (24)) / 4)] = date.getUTCDay();
  var start = Date.UTC(date.getUTCFullYear(), 0, 1, 0, 0, 0, 0);
  var yday = ((date.getTime() - start) / (1e3 * 60 * 60 * 24)) | 0;
  (growMemViews(), HEAP32)[(((tmPtr) + (28)) / 4)] = yday;
  return 0;
}

var MONTH_DAYS_LEAP_CUMULATIVE = [ 0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335 ];

var MONTH_DAYS_REGULAR_CUMULATIVE = [ 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334 ];

var isLeapYear = year => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

var ydayFromDate = date => {
  var leap = isLeapYear(date.getFullYear());
  var monthDaysCumulative = (leap ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE);
  var yday = monthDaysCumulative[date.getMonth()] + date.getDate() - 1;

  return yday;
};

function __localtime_js(time, tmPtr) {
  time = bigintToI53Checked(time);
  tmPtr = bigintToI53Checked(tmPtr);
  var date = new Date(time * 1e3);
  if (isNaN(date.getTime())) {
    return 1;
  }
  (growMemViews(), HEAP32)[((tmPtr) / 4)] = date.getSeconds();
  (growMemViews(), HEAP32)[(((tmPtr) + (4)) / 4)] = date.getMinutes();
  (growMemViews(), HEAP32)[(((tmPtr) + (8)) / 4)] = date.getHours();
  (growMemViews(), HEAP32)[(((tmPtr) + (12)) / 4)] = date.getDate();
  (growMemViews(), HEAP32)[(((tmPtr) + (16)) / 4)] = date.getMonth();
  (growMemViews(), HEAP32)[(((tmPtr) + (20)) / 4)] = date.getFullYear() - 1900;
  (growMemViews(), HEAP32)[(((tmPtr) + (24)) / 4)] = date.getDay();
  var yday = ydayFromDate(date) | 0;
  (growMemViews(), HEAP32)[(((tmPtr) + (28)) / 4)] = yday;
  (growMemViews(), HEAP64)[(((tmPtr) + (40)) / 8)] = BigInt(-(date.getTimezoneOffset() * 60));

  var start = new Date(date.getFullYear(), 0, 1);
  var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
  var winterOffset = start.getTimezoneOffset();
  var dst = (summerOffset != winterOffset && date.getTimezoneOffset() == Math.min(winterOffset, summerOffset)) | 0;
  (growMemViews(), HEAP32)[(((tmPtr) + (32)) / 4)] = dst;
  return 0;
}

function __mktime_js(tmPtr) {
  tmPtr = bigintToI53Checked(tmPtr);
  var ret = ((() => {
    var date = new Date((growMemViews(), HEAP32)[(((tmPtr) + (20)) / 4)] + 1900, (growMemViews(),
    HEAP32)[(((tmPtr) + (16)) / 4)], (growMemViews(), HEAP32)[(((tmPtr) + (12)) / 4)], (growMemViews(),
    HEAP32)[(((tmPtr) + (8)) / 4)], (growMemViews(), HEAP32)[(((tmPtr) + (4)) / 4)], (growMemViews(),
    HEAP32)[((tmPtr) / 4)], 0);
    if (isNaN(date.getTime())) {
      return -1;
    }



    var dst = (growMemViews(), HEAP32)[(((tmPtr) + (32)) / 4)];
    var guessedOffset = date.getTimezoneOffset();
    var start = new Date(date.getFullYear(), 0, 1);
    var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
    var winterOffset = start.getTimezoneOffset();
    var dstOffset = Math.min(winterOffset, summerOffset);

    if (dst < 0) {

      dst = Number(summerOffset != winterOffset && dstOffset == guessedOffset);
    } else if ((dst > 0) != (dstOffset == guessedOffset)) {
      var nonDstOffset = Math.max(winterOffset, summerOffset);
      var trueOffset = dst > 0 ? dstOffset : nonDstOffset;

      date.setTime(date.getTime() + (trueOffset - guessedOffset) * 6e4);
      if (isNaN(date.getTime())) {
        return -1;
      }
    }
    (growMemViews(), HEAP32)[(((tmPtr) + (32)) / 4)] = dst;
    (growMemViews(), HEAP32)[(((tmPtr) + (24)) / 4)] = date.getDay();
    var yday = ydayFromDate(date) | 0;
    (growMemViews(), HEAP32)[(((tmPtr) + (28)) / 4)] = yday;

    (growMemViews(), HEAP32)[((tmPtr) / 4)] = date.getSeconds();
    (growMemViews(), HEAP32)[(((tmPtr) + (4)) / 4)] = date.getMinutes();
    (growMemViews(), HEAP32)[(((tmPtr) + (8)) / 4)] = date.getHours();
    (growMemViews(), HEAP32)[(((tmPtr) + (12)) / 4)] = date.getDate();
    (growMemViews(), HEAP32)[(((tmPtr) + (16)) / 4)] = date.getMonth();
    (growMemViews(), HEAP32)[(((tmPtr) + (20)) / 4)] = date.getYear();

    return date.getTime() / 1e3;
  }))();
  return BigInt(ret);
}

const TZNAME_MAX = 16;

function __tzset_js(timezone, daylight, std_name, dst_name) {
  timezone = bigintToI53Checked(timezone);
  daylight = bigintToI53Checked(daylight);
  std_name = bigintToI53Checked(std_name);
  dst_name = bigintToI53Checked(dst_name);

  var currentYear = (new Date).getFullYear();
  var winter = new Date(currentYear, 0, 1);
  var summer = new Date(currentYear, 6, 1);
  var winterOffset = winter.getTimezoneOffset();
  var summerOffset = summer.getTimezoneOffset();






  var stdTimezoneOffset = Math.max(winterOffset, summerOffset);





  (growMemViews(), HEAPU64)[((timezone) / 8)] = BigInt(stdTimezoneOffset * 60);
  (growMemViews(), HEAP32)[((daylight) / 4)] = Number(winterOffset != summerOffset);
  var extractZone = timezoneOffset => {


    var sign = timezoneOffset >= 0 ? "-" : "+";
    var absOffset = Math.abs(timezoneOffset);
    var hours = String(Math.floor(absOffset / 60)).padStart(2, "0");
    var minutes = String(absOffset % 60).padStart(2, "0");
    return `UTC${sign}${hours}${minutes}`;
  };
  var winterName = extractZone(winterOffset);
  var summerName = extractZone(summerOffset);
  if (summerOffset < winterOffset) {

    stringToUTF8(winterName, std_name, TZNAME_MAX + 1);
    stringToUTF8(summerName, dst_name, TZNAME_MAX + 1);
  } else {
    stringToUTF8(winterName, dst_name, TZNAME_MAX + 1);
    stringToUTF8(summerName, std_name, TZNAME_MAX + 1);
  }
}

const __WASI_CLOCKID_REALTIME = 0;

const __WASI_CLOCKID_THREAD_CPUTIME_ID = 3;

var checkWasiClock = clock_id => clock_id >= __WASI_CLOCKID_REALTIME && clock_id <= __WASI_CLOCKID_THREAD_CPUTIME_ID;

const nowIsMonotonic = 1;

var _emscripten_date_now = () => Date.now();

var timeOrigin = performance.timeOrigin;

var _emscripten_get_now = () => timeOrigin + performance.now();

function _clock_time_get(clk_id, ignored_precision, ptime) {
  ignored_precision = bigintToI53Checked(ignored_precision);
  ptime = bigintToI53Checked(ptime);
  if (!checkWasiClock(clk_id)) {
    return EINVAL;
  }
  var now;

  if (clk_id === __WASI_CLOCKID_REALTIME) {
    now = _emscripten_date_now();
  } else if (nowIsMonotonic) {
    now = _emscripten_get_now();
  } else {
    return ENOSYS;
  }

  var nsec = Math.round(now * 1e6);
  (growMemViews(), HEAP64)[((ptime) / 8)] = BigInt(nsec);
  return 0;
}

var readEmAsmArgsArray = [];

var readEmAsmArgs = (sigPtr, buf) => {
  readEmAsmArgsArray.length = 0;
  var ch;


  while (ch = (growMemViews(), HEAPU8)[sigPtr++]) {


    var wide = (ch != 105);
    buf += wide && (buf % 8) ? 4 : 0;
    readEmAsmArgsArray.push(
    ch == 112 ? Number((growMemViews(), HEAPU64)[((buf) / 8)]) : ch == 106 ? (growMemViews(),
    HEAP64)[((buf) / 8)] : ch == 105 ? (growMemViews(), HEAP32)[((buf) / 4)] : (growMemViews(),
    HEAPF64)[((buf) / 8)]);
    buf += wide ? 8 : 4;
  }
  return readEmAsmArgsArray;
};

var runMainThreadEmAsm = (emAsmAddr, sigPtr, argbuf, sync) => {
  var args = readEmAsmArgs(sigPtr, argbuf);
  if (ENVIRONMENT_IS_PTHREAD) {









    return proxyToMainThread(0, emAsmAddr, sync, ...args);
  }
  return ASM_CONSTS[emAsmAddr](...args);
};

function _emscripten_asm_const_async_on_main_thread(emAsmAddr, sigPtr, argbuf) {
  emAsmAddr = bigintToI53Checked(emAsmAddr);
  sigPtr = bigintToI53Checked(sigPtr);
  argbuf = bigintToI53Checked(argbuf);
  return runMainThreadEmAsm(emAsmAddr, sigPtr, argbuf, 0);
}

var runEmAsmFunction = (code, sigPtr, argbuf) => {
  var args = readEmAsmArgs(sigPtr, argbuf);
  return ASM_CONSTS[code](...args);
};

function _emscripten_asm_const_int(code, sigPtr, argbuf) {
  code = bigintToI53Checked(code);
  sigPtr = bigintToI53Checked(sigPtr);
  argbuf = bigintToI53Checked(argbuf);
  return runEmAsmFunction(code, sigPtr, argbuf);
}

function _emscripten_asm_const_int_sync_on_main_thread(emAsmAddr, sigPtr, argbuf) {
  emAsmAddr = bigintToI53Checked(emAsmAddr);
  sigPtr = bigintToI53Checked(sigPtr);
  argbuf = bigintToI53Checked(argbuf);
  return runMainThreadEmAsm(emAsmAddr, sigPtr, argbuf, 1);
}

var _emscripten_check_blocking_allowed = () => {};

function _emscripten_err(str) {
  str = bigintToI53Checked(str);
  return err(UTF8ToString(str));
}

var runtimeKeepalivePush = () => {
  runtimeKeepaliveCounter += 1;
};

var _emscripten_exit_with_live_runtime = () => {
  runtimeKeepalivePush();
  throw "unwind";
};

const EMSCRIPTEN_RESULT_UNKNOWN_TARGET = -4;

var getCanvasSizeCallingThread = (target, width, height) => {
  var canvas = findCanvasEventTarget(target);
  if (!canvas) return EMSCRIPTEN_RESULT_UNKNOWN_TARGET;
  if (canvas.canvasSharedPtr) {



    var w = (growMemViews(), HEAP32)[((canvas.canvasSharedPtr) / 4)];
    var h = (growMemViews(), HEAP32)[(((canvas.canvasSharedPtr) + (4)) / 4)];
    (growMemViews(), HEAP32)[((width) / 4)] = w;
    (growMemViews(), HEAP32)[((height) / 4)] = h;
  } else if (canvas.offscreenCanvas) {
    (growMemViews(), HEAP32)[((width) / 4)] = canvas.offscreenCanvas.width;
    (growMemViews(), HEAP32)[((height) / 4)] = canvas.offscreenCanvas.height;
  } else if (!canvas.controlTransferredOffscreen) {
    (growMemViews(), HEAP32)[((width) / 4)] = canvas.width;
    (growMemViews(), HEAP32)[((height) / 4)] = canvas.height;
  } else {
    return EMSCRIPTEN_RESULT_UNKNOWN_TARGET;
  }
  return EMSCRIPTEN_RESULT_SUCCESS;
};

function getCanvasSizeMainThread(target, width, height) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(23, 0, 1, target, width, height);
  return getCanvasSizeCallingThread(target, width, height);
}

function _emscripten_get_canvas_element_size(target, width, height) {
  target = bigintToI53Checked(target);
  width = bigintToI53Checked(width);
  height = bigintToI53Checked(height);
  var canvas = findCanvasEventTarget(target);
  if (canvas) {
    return getCanvasSizeCallingThread(target, width, height);
  }
  return getCanvasSizeMainThread(target, width, height);
}

var getHeapMax = () => 8589934592;

var _emscripten_get_heap_max = () => BigInt(getHeapMax());

var _emscripten_glActiveTexture = x0 => GLctx.activeTexture(x0);

var _emscripten_glAttachShader = (program, shader) => {
  GLctx.attachShader(GL.programs[program], GL.shaders[shader]);
};

var _emscripten_glBeginQuery = (target, id) => {
  GLctx.beginQuery(target, GL.queries[id]);
};

var _emscripten_glBeginTransformFeedback = x0 => GLctx.beginTransformFeedback(x0);

function _emscripten_glBindAttribLocation(program, index, name) {
  name = bigintToI53Checked(name);
  GLctx.bindAttribLocation(GL.programs[program], index, UTF8ToString(name));
}

const GL_PIXEL_PACK_BUFFER = 35051;

const GL_PIXEL_UNPACK_BUFFER = 35052;

var _emscripten_glBindBuffer = (target, buffer) => {



  if (buffer && !GL.buffers[buffer]) {
    var b = GLctx.createBuffer();
    b.name = buffer;
    GL.buffers[buffer] = b;
  }
  if (target == GL_ARRAY_BUFFER) {
    GLctx.currentArrayBufferBinding = buffer;
  } else if (target == GL_ELEMENT_ARRAY_BUFFER) {
    GLctx.currentElementArrayBufferBinding = buffer;
  }
  if (target == GL_PIXEL_PACK_BUFFER) {





    GLctx.currentPixelPackBufferBinding = buffer;
  } else if (target == GL_PIXEL_UNPACK_BUFFER) {





    GLctx.currentPixelUnpackBufferBinding = buffer;
  }
  GLctx.bindBuffer(target, GL.buffers[buffer]);
};

var _emscripten_glBindBufferBase = (target, index, buffer) => {
  GLctx.bindBufferBase(target, index, GL.buffers[buffer]);
};

function _emscripten_glBindBufferRange(target, index, buffer, offset, ptrsize) {
  offset = bigintToI53Checked(offset);
  ptrsize = bigintToI53Checked(ptrsize);
  GLctx.bindBufferRange(target, index, GL.buffers[buffer], offset, ptrsize);
}

var _emscripten_glBindFramebuffer = (target, framebuffer) => {



  GLctx.bindFramebuffer(target, framebuffer ? GL.framebuffers[framebuffer] : GL.currentContext.defaultFbo);
};

var _emscripten_glBindRenderbuffer = (target, renderbuffer) => {
  GLctx.bindRenderbuffer(target, GL.renderbuffers[renderbuffer]);
};

var _emscripten_glBindSampler = (unit, sampler) => {
  GLctx.bindSampler(unit, GL.samplers[sampler]);
};

var _emscripten_glBindTexture = (target, texture) => {
  GLctx.bindTexture(target, GL.textures[texture]);
};

var _emscripten_glBindTransformFeedback = (target, id) => {
  GLctx.bindTransformFeedback(target, GL.transformFeedbacks[id]);
};

var _emscripten_glBindVertexArray = vao => {
  GLctx.bindVertexArray(GL.vaos[vao]);
  var ibo = GLctx.getParameter(GL_ELEMENT_ARRAY_BUFFER_BINDING);
  GLctx.currentElementArrayBufferBinding = ibo ? (ibo.name | 0) : 0;
};

var _emscripten_glBlendColor = (x0, x1, x2, x3) => GLctx.blendColor(x0, x1, x2, x3);

var _emscripten_glBlendEquation = x0 => GLctx.blendEquation(x0);

var _emscripten_glBlendEquationSeparate = (x0, x1) => GLctx.blendEquationSeparate(x0, x1);

var _emscripten_glBlendFunc = (x0, x1) => GLctx.blendFunc(x0, x1);

var _emscripten_glBlendFuncSeparate = (x0, x1, x2, x3) => GLctx.blendFuncSeparate(x0, x1, x2, x3);

var _emscripten_glBlitFramebuffer = (x0, x1, x2, x3, x4, x5, x6, x7, x8, x9) => GLctx.blitFramebuffer(x0, x1, x2, x3, x4, x5, x6, x7, x8, x9);

function _emscripten_glBufferData(target, size, data, usage) {
  size = bigintToI53Checked(size);
  data = bigintToI53Checked(data);




  GLctx.bufferData(target, data ? (growMemViews(), HEAPU8).subarray(data, data + size) : size, usage);
}

function _emscripten_glBufferSubData(target, offset, size, data) {
  offset = bigintToI53Checked(offset);
  size = bigintToI53Checked(size);
  data = bigintToI53Checked(data);
  return webglBufferSubData(target, offset, size, data);
}

var _emscripten_glCheckFramebufferStatus = x0 => GLctx.checkFramebufferStatus(x0);

var _emscripten_glClear = x0 => GLctx.clear(x0);

var _emscripten_glClearBufferfi = (x0, x1, x2, x3) => GLctx.clearBufferfi(x0, x1, x2, x3);

  var HEAPF32;

function _emscripten_glClearBufferfv(buffer, drawbuffer, value) {
  value = bigintToI53Checked(value);
  GLctx.clearBufferfv(buffer, drawbuffer, (growMemViews(), HEAPF32), ((value) / 4));
}

function _emscripten_glClearBufferiv(buffer, drawbuffer, value) {
  value = bigintToI53Checked(value);
  GLctx.clearBufferiv(buffer, drawbuffer, (growMemViews(), HEAP32), ((value) / 4));
}

function _emscripten_glClearBufferuiv(buffer, drawbuffer, value) {
  value = bigintToI53Checked(value);
  GLctx.clearBufferuiv(buffer, drawbuffer, (growMemViews(), HEAPU32), ((value) / 4));
}

var _emscripten_glClearColor = (x0, x1, x2, x3) => GLctx.clearColor(x0, x1, x2, x3);

var _emscripten_glClearDepthf = x0 => GLctx.clearDepth(x0);

var _emscripten_glClearStencil = x0 => GLctx.clearStencil(x0);

function _emscripten_glClientWaitSync(sync, flags, timeout) {
  sync = bigintToI53Checked(sync);




  timeout = Number(timeout);
  return GLctx.clientWaitSync(GL.syncs[sync], flags, timeout);
}

var _emscripten_glColorMask = (red, green, blue, alpha) => {
  GLctx.colorMask(!!red, !!green, !!blue, !!alpha);
};

var _emscripten_glCompileShader = shader => {
  GLctx.compileShader(GL.shaders[shader]);
};

function _emscripten_glCompressedTexImage2D(target, level, internalFormat, width, height, border, imageSize, data) {
  data = bigintToI53Checked(data);





  if (true) {
    if (GLctx.currentPixelUnpackBufferBinding || !imageSize) {
      GLctx.compressedTexImage2D(target, level, internalFormat, width, height, border, imageSize, data);
      return;
    }
  }
  GLctx.compressedTexImage2D(target, level, internalFormat, width, height, border, (growMemViews(),
  HEAPU8).subarray(data, data + imageSize));
}

function _emscripten_glCompressedTexImage3D(target, level, internalFormat, width, height, depth, border, imageSize, data) {
  data = bigintToI53Checked(data);
  if (GLctx.currentPixelUnpackBufferBinding) {
    GLctx.compressedTexImage3D(target, level, internalFormat, width, height, depth, border, imageSize, data);
  } else {
    GLctx.compressedTexImage3D(target, level, internalFormat, width, height, depth, border, (growMemViews(),
    HEAPU8), data, imageSize);
  }
}

function _emscripten_glCompressedTexSubImage2D(target, level, xoffset, yoffset, width, height, format, imageSize, data) {
  data = bigintToI53Checked(data);
  if (true) {
    if (GLctx.currentPixelUnpackBufferBinding || !imageSize) {
      GLctx.compressedTexSubImage2D(target, level, xoffset, yoffset, width, height, format, imageSize, data);
      return;
    }
  }
  GLctx.compressedTexSubImage2D(target, level, xoffset, yoffset, width, height, format, (growMemViews(),
  HEAPU8).subarray(data, data + imageSize));
}

function _emscripten_glCompressedTexSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, imageSize, data) {
  data = bigintToI53Checked(data);
  if (GLctx.currentPixelUnpackBufferBinding) {
    GLctx.compressedTexSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, imageSize, data);
  } else {
    GLctx.compressedTexSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, (growMemViews(),
    HEAPU8), data, imageSize);
  }
}

function _emscripten_glCopyBufferSubData(x0, x1, x2, x3, x4) {
  x2 = bigintToI53Checked(x2);
  x3 = bigintToI53Checked(x3);
  x4 = bigintToI53Checked(x4);
  return GLctx.copyBufferSubData(x0, x1, x2, x3, x4);
}

var _emscripten_glCopyTexImage2D = (x0, x1, x2, x3, x4, x5, x6, x7) => GLctx.copyTexImage2D(x0, x1, x2, x3, x4, x5, x6, x7);

var _emscripten_glCopyTexSubImage2D = (x0, x1, x2, x3, x4, x5, x6, x7) => GLctx.copyTexSubImage2D(x0, x1, x2, x3, x4, x5, x6, x7);

var _emscripten_glCopyTexSubImage3D = (x0, x1, x2, x3, x4, x5, x6, x7, x8) => GLctx.copyTexSubImage3D(x0, x1, x2, x3, x4, x5, x6, x7, x8);

var _emscripten_glCreateProgram = () => {
  var id = GL.getNewId(GL.programs);
  var program = GLctx.createProgram();

  program.name = id;


  program.maxUniformLength = program.maxAttributeLength = program.maxUniformBlockNameLength = 0;
  program.uniformIdCounter = 1;
  GL.programs[id] = program;
  return id;
};

var _emscripten_glCreateShader = shaderType => {
  var id = GL.getNewId(GL.shaders);
  GL.shaders[id] = GLctx.createShader(shaderType);
  return id;
};

var _emscripten_glCullFace = x0 => GLctx.cullFace(x0);

function _emscripten_glDeleteBuffers(n, buffers) {
  buffers = bigintToI53Checked(buffers);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((buffers) + (i * 4)) / 4)];
    var buffer = GL.buffers[id];


    if (!buffer) continue;
    GLctx.deleteBuffer(buffer);
    buffer.name = 0;
    GL.buffers[id] = null;
    if (id == GLctx.currentArrayBufferBinding) GLctx.currentArrayBufferBinding = 0;
    if (id == GLctx.currentElementArrayBufferBinding) GLctx.currentElementArrayBufferBinding = 0;
    if (id == GLctx.currentPixelPackBufferBinding) GLctx.currentPixelPackBufferBinding = 0;
    if (id == GLctx.currentPixelUnpackBufferBinding) GLctx.currentPixelUnpackBufferBinding = 0;
  }
}

function _emscripten_glDeleteFramebuffers(n, framebuffers) {
  framebuffers = bigintToI53Checked(framebuffers);
  for (var i = 0; i < n; ++i) {
    var id = (growMemViews(), HEAP32)[(((framebuffers) + (i * 4)) / 4)];
    var framebuffer = GL.framebuffers[id];
    if (!framebuffer) continue;

    GLctx.deleteFramebuffer(framebuffer);
    framebuffer.name = 0;
    GL.framebuffers[id] = null;
  }
}

const GL_INVALID_VALUE = 1281;

var _emscripten_glDeleteProgram = id => {
  if (!id) return;
  var program = GL.programs[id];
  if (!program) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  GLctx.deleteProgram(program);
  program.name = 0;
  GL.programs[id] = null;
};

function _emscripten_glDeleteQueries(n, ids) {
  ids = bigintToI53Checked(ids);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((ids) + (i * 4)) / 4)];
    var query = GL.queries[id];
    if (!query) continue;

    GLctx.deleteQuery(query);
    GL.queries[id] = null;
  }
}

function _emscripten_glDeleteRenderbuffers(n, renderbuffers) {
  renderbuffers = bigintToI53Checked(renderbuffers);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((renderbuffers) + (i * 4)) / 4)];
    var renderbuffer = GL.renderbuffers[id];
    if (!renderbuffer) continue;

    GLctx.deleteRenderbuffer(renderbuffer);
    renderbuffer.name = 0;
    GL.renderbuffers[id] = null;
  }
}

function _emscripten_glDeleteSamplers(n, samplers) {
  samplers = bigintToI53Checked(samplers);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((samplers) + (i * 4)) / 4)];
    var sampler = GL.samplers[id];
    if (!sampler) continue;
    GLctx.deleteSampler(sampler);
    sampler.name = 0;
    GL.samplers[id] = null;
  }
}

var _emscripten_glDeleteShader = id => {
  if (!id) return;
  var shader = GL.shaders[id];
  if (!shader) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  GLctx.deleteShader(shader);
  GL.shaders[id] = null;
};

function _emscripten_glDeleteSync(id) {
  id = bigintToI53Checked(id);
  if (!id) return;
  var sync = GL.syncs[id];
  if (!sync) {

    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  GLctx.deleteSync(sync);
  sync.name = 0;
  GL.syncs[id] = null;
}

function _emscripten_glDeleteTextures(n, textures) {
  textures = bigintToI53Checked(textures);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((textures) + (i * 4)) / 4)];
    var texture = GL.textures[id];


    if (!texture) continue;
    GLctx.deleteTexture(texture);
    texture.name = 0;
    GL.textures[id] = null;
  }
}

function _emscripten_glDeleteTransformFeedbacks(n, ids) {
  ids = bigintToI53Checked(ids);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((ids) + (i * 4)) / 4)];
    var transformFeedback = GL.transformFeedbacks[id];
    if (!transformFeedback) continue;

    GLctx.deleteTransformFeedback(transformFeedback);
    transformFeedback.name = 0;
    GL.transformFeedbacks[id] = null;
  }
}

function _emscripten_glDeleteVertexArrays(n, vaos) {
  vaos = bigintToI53Checked(vaos);
  for (var i = 0; i < n; i++) {
    var id = (growMemViews(), HEAP32)[(((vaos) + (i * 4)) / 4)];
    GLctx.deleteVertexArray(GL.vaos[id]);
    GL.vaos[id] = null;
  }
}

var _emscripten_glDepthFunc = x0 => GLctx.depthFunc(x0);

var _emscripten_glDepthMask = flag => {
  GLctx.depthMask(!!flag);
};

var _emscripten_glDepthRangef = (x0, x1) => GLctx.depthRange(x0, x1);

var _emscripten_glDetachShader = (program, shader) => {
  GLctx.detachShader(GL.programs[program], GL.shaders[shader]);
};

var _emscripten_glDisable = x0 => GLctx.disable(x0);

var _emscripten_glDisableVertexAttribArray = index => {
  var cb = GL.currentContext.clientBuffers[index];
  cb.enabled = false;
  GLctx.disableVertexAttribArray(index);
};

var _emscripten_glDrawArrays = (mode, first, count) => {

  GL.preDrawHandleClientVertexAttribBindings(first + count);
  GLctx.drawArrays(mode, first, count);
  GL.postDrawHandleClientVertexAttribBindings();
};

var _emscripten_glDrawArraysInstanced = (mode, first, count, primcount) => {
  GLctx.drawArraysInstanced(mode, first, count, primcount);
};

var tempFixedLengthArray = [];

function _emscripten_glDrawBuffers(n, bufs) {
  bufs = bigintToI53Checked(bufs);
  var bufArray = tempFixedLengthArray[n];
  for (var i = 0; i < n; i++) {
    bufArray[i] = (growMemViews(), HEAP32)[(((bufs) + (i * 4)) / 4)];
  }
  GLctx.drawBuffers(bufArray);
}

const GL_UNSIGNED_INT = 5125;

const GL_UNSIGNED_SHORT = 5123;

function _emscripten_glDrawElements(mode, count, type, indices) {
  indices = bigintToI53Checked(indices);
  var buf;
  var vertexes = 0;
  if (!GLctx.currentElementArrayBufferBinding) {
    var size = GL.calcBufLength(1, type, 0, count);
    buf = GL.getTempIndexBuffer(size);
    GLctx.bindBuffer(GL_ELEMENT_ARRAY_BUFFER, buf);
    webglBufferSubData(GL_ELEMENT_ARRAY_BUFFER, 0, size, indices);

    if (count > 0) {
      for (var i = 0; i < GL.currentContext.maxVertexAttribs; ++i) {
        var cb = GL.currentContext.clientBuffers[i];
        if (cb.clientside && cb.enabled) {
          let arrayClass;
          switch (type) {
           case GL_UNSIGNED_BYTE:
            arrayClass = Uint8Array;
            break;

           case GL_UNSIGNED_SHORT:
            arrayClass = Uint16Array;
            break;

           case GL_UNSIGNED_INT:
            arrayClass = Uint32Array;
            break;

           default:
            GL.recordError(GL_INVALID_OPERATION);
            return;
          }
          vertexes = new arrayClass((growMemViews(), HEAPU8).buffer, indices, count).reduce((max, current) => Math.max(max, current)) + 1;
          break;
        }
      }
    }

    indices = 0;
  }

  GL.preDrawHandleClientVertexAttribBindings(vertexes);
  GLctx.drawElements(mode, count, type, indices);
  GL.postDrawHandleClientVertexAttribBindings();
  if (!GLctx.currentElementArrayBufferBinding) {
    GLctx.bindBuffer(GL_ELEMENT_ARRAY_BUFFER, null);
  }
}

function _emscripten_glDrawElementsInstanced(mode, count, type, indices, primcount) {
  indices = bigintToI53Checked(indices);
  GLctx.drawElementsInstanced(mode, count, type, indices, primcount);
}

function _emscripten_glDrawRangeElements(mode, start, end, count, type, indices) {
  indices = bigintToI53Checked(indices);




  _glDrawElements(mode, count, type, indices);
}

var _emscripten_glEnable = x0 => GLctx.enable(x0);

var _emscripten_glEnableVertexAttribArray = index => {
  var cb = GL.currentContext.clientBuffers[index];
  cb.enabled = true;
  GLctx.enableVertexAttribArray(index);
};

var _emscripten_glEndQuery = x0 => GLctx.endQuery(x0);

var _emscripten_glEndTransformFeedback = () => GLctx.endTransformFeedback();

function _emscripten_glFenceSync(condition, flags) {
  var ret = ((() => {
    var sync = GLctx.fenceSync(condition, flags);
    if (sync) {
      var id = GL.getNewId(GL.syncs);
      sync.name = id;
      GL.syncs[id] = sync;
      return id;
    }
    return 0;
  }))();
  return BigInt(ret);
}

var _emscripten_glFinish = () => GLctx.finish();

var _emscripten_glFlush = () => GLctx.flush();

const GL_INVALID_ENUM = 1280;

const GL_MAP_FLUSH_EXPLICIT_BIT = 16;

const GL_COPY_READ_BUFFER = 36662;

const GL_COPY_READ_BUFFER_BINDING = 36662;

const GL_COPY_WRITE_BUFFER = 36663;

const GL_COPY_WRITE_BUFFER_BINDING = 36663;

const GL_PIXEL_PACK_BUFFER_BINDING = 35053;

const GL_PIXEL_UNPACK_BUFFER_BINDING = 35055;

const GL_TRANSFORM_FEEDBACK_BUFFER = 35982;

const GL_TRANSFORM_FEEDBACK_BUFFER_BINDING = 35983;

const GL_UNIFORM_BUFFER = 35345;

const GL_UNIFORM_BUFFER_BINDING = 35368;

var emscriptenWebGLGetBufferBinding = target => {
  switch (target) {
   case GL_ARRAY_BUFFER:
    target = GL_ARRAY_BUFFER_BINDING;
    break;

   case GL_ELEMENT_ARRAY_BUFFER:
    target = GL_ELEMENT_ARRAY_BUFFER_BINDING;
    break;

   case GL_PIXEL_PACK_BUFFER:
    target = GL_PIXEL_PACK_BUFFER_BINDING;
    break;

   case GL_PIXEL_UNPACK_BUFFER:
    target = GL_PIXEL_UNPACK_BUFFER_BINDING;
    break;

   case GL_TRANSFORM_FEEDBACK_BUFFER:
    target = GL_TRANSFORM_FEEDBACK_BUFFER_BINDING;
    break;

   case GL_COPY_READ_BUFFER:
    target = GL_COPY_READ_BUFFER_BINDING;
    break;

   case GL_COPY_WRITE_BUFFER:
    target = GL_COPY_WRITE_BUFFER_BINDING;
    break;

   case GL_UNIFORM_BUFFER:
    target = GL_UNIFORM_BUFFER_BINDING;
    break;
  }
  var buffer = GLctx.getParameter(target);
  if (buffer) return buffer.name | 0; else return 0;
};

const GL_TEXTURE_BUFFER = 35882;

var emscriptenWebGLValidateMapBufferTarget = target => {
  switch (target) {
   case GL_ARRAY_BUFFER:
   case GL_ELEMENT_ARRAY_BUFFER:
   case GL_COPY_READ_BUFFER:
   case GL_COPY_WRITE_BUFFER:
   case GL_PIXEL_PACK_BUFFER:
   case GL_PIXEL_UNPACK_BUFFER:
   case GL_TEXTURE_BUFFER:
   case GL_TRANSFORM_FEEDBACK_BUFFER:
   case GL_UNIFORM_BUFFER:
    return true;

   default:
    return false;
  }
};

function _emscripten_glFlushMappedBufferRange(target, offset, length) {
  offset = bigintToI53Checked(offset);
  length = bigintToI53Checked(length);
  if (!emscriptenWebGLValidateMapBufferTarget(target)) {
    GL.recordError(GL_INVALID_ENUM);
    err("GL_INVALID_ENUM in glFlushMappedBufferRange");
    return;
  }
  var mapping = GL.mappedBuffers[emscriptenWebGLGetBufferBinding(target)];
  if (!mapping) {
    GL.recordError(GL_INVALID_OPERATION);
    err("buffer was never mapped in glFlushMappedBufferRange");
    return;
  }
  if (!(mapping.access & GL_MAP_FLUSH_EXPLICIT_BIT)) {
    GL.recordError(GL_INVALID_OPERATION);
    err("buffer was not mapped with GL_MAP_FLUSH_EXPLICIT_BIT in glFlushMappedBufferRange");
    return;
  }
  if (offset < 0 || length < 0 || offset + length > mapping.length) {
    GL.recordError(GL_INVALID_VALUE);
    err("invalid range in glFlushMappedBufferRange");
    return;
  }
  webglBufferSubData(target, mapping.offset, length, mapping.mem + offset);
}

var _emscripten_glFramebufferRenderbuffer = (target, attachment, renderbuffertarget, renderbuffer) => {
  GLctx.framebufferRenderbuffer(target, attachment, renderbuffertarget, GL.renderbuffers[renderbuffer]);
};

var _emscripten_glFramebufferTexture2D = (target, attachment, textarget, texture, level) => {
  GLctx.framebufferTexture2D(target, attachment, textarget, GL.textures[texture], level);
};

var _emscripten_glFramebufferTextureLayer = (target, attachment, texture, level, layer) => {
  GLctx.framebufferTextureLayer(target, attachment, GL.textures[texture], level, layer);
};

var _emscripten_glFrontFace = x0 => GLctx.frontFace(x0);

function _emscripten_glGenBuffers(n, buffers) {
  buffers = bigintToI53Checked(buffers);
  GL.genObject(n, buffers, "createBuffer", GL.buffers);
}

function _emscripten_glGenFramebuffers(n, ids) {
  ids = bigintToI53Checked(ids);
  GL.genObject(n, ids, "createFramebuffer", GL.framebuffers);
}

function _emscripten_glGenQueries(n, ids) {
  ids = bigintToI53Checked(ids);
  GL.genObject(n, ids, "createQuery", GL.queries);
}

function _emscripten_glGenRenderbuffers(n, renderbuffers) {
  renderbuffers = bigintToI53Checked(renderbuffers);
  GL.genObject(n, renderbuffers, "createRenderbuffer", GL.renderbuffers);
}

function _emscripten_glGenSamplers(n, samplers) {
  samplers = bigintToI53Checked(samplers);
  GL.genObject(n, samplers, "createSampler", GL.samplers);
}

function _emscripten_glGenTextures(n, textures) {
  textures = bigintToI53Checked(textures);
  GL.genObject(n, textures, "createTexture", GL.textures);
}

function _emscripten_glGenTransformFeedbacks(n, ids) {
  ids = bigintToI53Checked(ids);
  GL.genObject(n, ids, "createTransformFeedback", GL.transformFeedbacks);
}

function _emscripten_glGenVertexArrays(n, arrays) {
  arrays = bigintToI53Checked(arrays);
  GL.genObject(n, arrays, "createVertexArray", GL.vaos);
}

var _emscripten_glGenerateMipmap = x0 => GLctx.generateMipmap(x0);

var __glGetActiveAttribOrUniform = (funcName, program, index, bufSize, length, size, type, name) => {
  program = GL.programs[program];
  var info = GLctx[funcName](program, index);
  if (info) {

    var numBytesWrittenExclNull = name && stringToUTF8(info.name, name, bufSize);
    if (length) (growMemViews(), HEAP32)[((length) / 4)] = numBytesWrittenExclNull;
    if (size) (growMemViews(), HEAP32)[((size) / 4)] = info.size;
    if (type) (growMemViews(), HEAP32)[((type) / 4)] = info.type;
  }
};

function _emscripten_glGetActiveAttrib(program, index, bufSize, length, size, type, name) {
  length = bigintToI53Checked(length);
  size = bigintToI53Checked(size);
  type = bigintToI53Checked(type);
  name = bigintToI53Checked(name);
  return __glGetActiveAttribOrUniform("getActiveAttrib", program, index, bufSize, length, size, type, name);
}

function _emscripten_glGetActiveUniform(program, index, bufSize, length, size, type, name) {
  length = bigintToI53Checked(length);
  size = bigintToI53Checked(size);
  type = bigintToI53Checked(type);
  name = bigintToI53Checked(name);
  return __glGetActiveAttribOrUniform("getActiveUniform", program, index, bufSize, length, size, type, name);
}

function _emscripten_glGetActiveUniformBlockName(program, uniformBlockIndex, bufSize, length, uniformBlockName) {
  length = bigintToI53Checked(length);
  uniformBlockName = bigintToI53Checked(uniformBlockName);
  program = GL.programs[program];
  var result = GLctx.getActiveUniformBlockName(program, uniformBlockIndex);
  if (!result) return;

  if (uniformBlockName && bufSize > 0) {
    var numBytesWrittenExclNull = stringToUTF8(result, uniformBlockName, bufSize);
    if (length) (growMemViews(), HEAP32)[((length) / 4)] = numBytesWrittenExclNull;
  } else {
    if (length) (growMemViews(), HEAP32)[((length) / 4)] = 0;
  }
}

const GL_UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES = 35395;

const GL_UNIFORM_BLOCK_NAME_LENGTH = 35393;

function _emscripten_glGetActiveUniformBlockiv(program, uniformBlockIndex, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  program = GL.programs[program];
  if (pname == GL_UNIFORM_BLOCK_NAME_LENGTH) {
    var name = GLctx.getActiveUniformBlockName(program, uniformBlockIndex);
    (growMemViews(), HEAP32)[((params) / 4)] = name.length + 1;
    return;
  }
  var result = GLctx.getActiveUniformBlockParameter(program, uniformBlockIndex, pname);
  if (result === null) return;

  if (pname == GL_UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES) {
    for (var i = 0; i < result.length; i++) {
      (growMemViews(), HEAP32)[(((params) + (i * 4)) / 4)] = result[i];
    }
  } else {
    (growMemViews(), HEAP32)[((params) / 4)] = result;
  }
}

function _emscripten_glGetActiveUniformsiv(program, uniformCount, uniformIndices, pname, params) {
  uniformIndices = bigintToI53Checked(uniformIndices);
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (uniformCount > 0 && uniformIndices == 0) {
    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  program = GL.programs[program];
  var ids = [];
  for (var i = 0; i < uniformCount; i++) {
    ids.push((growMemViews(), HEAP32)[(((uniformIndices) + (i * 4)) / 4)]);
  }
  var result = GLctx.getActiveUniforms(program, ids, pname);
  if (!result) return;

  var len = result.length;
  for (var i = 0; i < len; i++) {
    (growMemViews(), HEAP32)[(((params) + (i * 4)) / 4)] = result[i];
  }
}

function _emscripten_glGetAttachedShaders(program, maxCount, count, shaders) {
  count = bigintToI53Checked(count);
  shaders = bigintToI53Checked(shaders);
  var result = GLctx.getAttachedShaders(GL.programs[program]);
  var len = result.length;
  if (len > maxCount) {
    len = maxCount;
  }
  (growMemViews(), HEAP32)[((count) / 4)] = len;
  for (var i = 0; i < len; ++i) {
    var id = GL.shaders.indexOf(result[i]);
    (growMemViews(), HEAP32)[(((shaders) + (i * 4)) / 4)] = id;
  }
}

function _emscripten_glGetAttribLocation(program, name) {
  name = bigintToI53Checked(name);
  return GLctx.getAttribLocation(GL.programs[program], UTF8ToString(name));
}

const EM_FUNC_SIG_PARAM_B = 4;

const EM_FUNC_SIG_PARAM_F = 2;

const EM_FUNC_SIG_PARAM_I = 0;

const EM_FUNC_SIG_PARAM_J = 1;

const GL_COMPRESSED_TEXTURE_FORMATS = 34467;

const GL_MAJOR_VERSION = 33307;

const GL_MINOR_VERSION = 33308;

const GL_NUM_COMPRESSED_TEXTURE_FORMATS = 34466;

const GL_NUM_EXTENSIONS = 33309;

const GL_NUM_PROGRAM_BINARY_FORMATS = 34814;

const GL_NUM_SHADER_BINARY_FORMATS = 36345;

const GL_READ_FRAMEBUFFER_BINDING = 36010;

const GL_SAMPLER_BINDING = 35097;

const GL_SHADER_BINARY_FORMATS = 36344;

const GL_SHADER_COMPILER = 36346;

const GL_TEXTURE_BINDING_2D_ARRAY = 35869;

const GL_TEXTURE_BINDING_3D = 32874;

const GL_TEXTURE_BINDING_CUBE_MAP = 34068;

const GL_TRANSFORM_FEEDBACK_BINDING = 36389;

var webglGetExtensions = () => {
  var exts = getEmscriptenSupportedExtensions(GLctx);
  exts = exts.concat(exts.map(e => "GL_" + e));
  return exts;
};

var writeI53ToI64 = (ptr, num) => {
  (growMemViews(), HEAPU32)[((ptr) / 4)] = num;
  var lower = (growMemViews(), HEAPU32)[((ptr) / 4)];
  (growMemViews(), HEAPU32)[(((ptr) + (4)) / 4)] = (num - lower) / 4294967296;
};

var emscriptenWebGLGet = (name_, p, type) => {





  if (!p) {
    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  var ret = undefined;
  switch (name_) {

    case GL_SHADER_COMPILER:
    ret = 1;
    break;

   case GL_SHADER_BINARY_FORMATS:
    if (type != EM_FUNC_SIG_PARAM_I && type != EM_FUNC_SIG_PARAM_J) {
      GL.recordError(GL_INVALID_ENUM);
    }


    return;

   case GL_NUM_PROGRAM_BINARY_FORMATS:
   case GL_NUM_SHADER_BINARY_FORMATS:
    ret = 0;
    break;

   case GL_NUM_COMPRESSED_TEXTURE_FORMATS:




    var formats = GLctx.getParameter(GL_COMPRESSED_TEXTURE_FORMATS);
    ret = formats ? formats.length : 0;
    break;

   case GL_NUM_EXTENSIONS:
    if (GL.currentContext.version < 2) {

      GL.recordError(GL_INVALID_OPERATION);
      return;
    }
    ret = webglGetExtensions().length;
    break;

   case GL_MAJOR_VERSION:
   case GL_MINOR_VERSION:
    if (GL.currentContext.version < 2) {
      GL.recordError(GL_INVALID_ENUM);
      return;
    }
    ret = name_ == GL_MAJOR_VERSION ? 3 : 0;

    break;
  }
  if (ret === undefined) {
    var result = GLctx.getParameter(name_);
    switch (typeof result) {
     case "number":
      ret = result;
      break;

     case "boolean":
      ret = result ? 1 : 0;
      break;

     case "string":
      GL.recordError(GL_INVALID_ENUM);
      return;

     case "object":
      if (result === null) {



        switch (name_) {
         case GL_ARRAY_BUFFER_BINDING:
         case GL_CURRENT_PROGRAM:
         case GL_ELEMENT_ARRAY_BUFFER_BINDING:
         case GL_FRAMEBUFFER_BINDING:

          case GL_RENDERBUFFER_BINDING:
         case GL_TEXTURE_BINDING_2D:
         case GL_VERTEX_ARRAY_BINDING:

          case GL_COPY_READ_BUFFER_BINDING:

          case GL_COPY_WRITE_BUFFER_BINDING:

          case GL_PIXEL_PACK_BUFFER_BINDING:
         case GL_PIXEL_UNPACK_BUFFER_BINDING:
         case GL_READ_FRAMEBUFFER_BINDING:
         case GL_SAMPLER_BINDING:
         case GL_TEXTURE_BINDING_2D_ARRAY:
         case GL_TEXTURE_BINDING_3D:
         case GL_TRANSFORM_FEEDBACK_BINDING:
         case GL_TRANSFORM_FEEDBACK_BUFFER_BINDING:
         case GL_UNIFORM_BUFFER_BINDING:
         case GL_TEXTURE_BINDING_CUBE_MAP:
          {
            ret = 0;
            break;
          }

         default:
          {
            GL.recordError(GL_INVALID_ENUM);
            return;
          }
        }
      } else if (result instanceof Float32Array || result instanceof Uint32Array || result instanceof Int32Array || result instanceof Array) {
        for (var i = 0; i < result.length; ++i) {
          switch (type) {
           case EM_FUNC_SIG_PARAM_I:
            (growMemViews(), HEAP32)[(((p) + (i * 4)) / 4)] = result[i];
            break;

           case EM_FUNC_SIG_PARAM_F:
            (growMemViews(), HEAPF32)[(((p) + (i * 4)) / 4)] = result[i];
            break;

           case EM_FUNC_SIG_PARAM_B:
            (growMemViews(), HEAP8)[(p) + (i)] = result[i] ? 1 : 0;
            break;
          }
        }
        return;
      } else {
        try {
          ret = result.name | 0;
        } catch (e) {
          GL.recordError(GL_INVALID_ENUM);
          err(`GL_INVALID_ENUM in glGet${type}v: Unknown object returned from WebGL getParameter(${name_})! (error: ${e})`);
          return;
        }
      }
      break;

     default:
      GL.recordError(GL_INVALID_ENUM);
      err(`GL_INVALID_ENUM in glGet${type}v: Native code calling glGet${type}v(${name_}) and it returns ${result} of type ${typeof (result)}!`);
      return;
    }
  }
  switch (type) {
   case EM_FUNC_SIG_PARAM_J:
    writeI53ToI64(p, ret);
    break;

   case EM_FUNC_SIG_PARAM_I:
    (growMemViews(), HEAP32)[((p) / 4)] = ret;
    break;

   case EM_FUNC_SIG_PARAM_F:
    (growMemViews(), HEAPF32)[((p) / 4)] = ret;
    break;

   case EM_FUNC_SIG_PARAM_B:
    (growMemViews(), HEAP8)[p] = ret ? 1 : 0;
    break;
  }
};

function _emscripten_glGetBooleanv(name_, p) {
  p = bigintToI53Checked(p);
  return emscriptenWebGLGet(name_, p, EM_FUNC_SIG_PARAM_B);
}

function _emscripten_glGetBufferParameteri64v(target, value, data) {
  data = bigintToI53Checked(data);
  if (!data) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  writeI53ToI64(data, GLctx.getBufferParameter(target, value));
}

function _emscripten_glGetBufferParameteriv(target, value, data) {
  data = bigintToI53Checked(data);
  if (!data) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAP32)[((data) / 4)] = GLctx.getBufferParameter(target, value);
}

const GL_BUFFER_MAP_POINTER = 35005;

function _emscripten_glGetBufferPointerv(target, pname, params) {
  params = bigintToI53Checked(params);
  if (pname == GL_BUFFER_MAP_POINTER) {
    var ptr = 0;
    var mappedBuffer = GL.mappedBuffers[emscriptenWebGLGetBufferBinding(target)];
    if (mappedBuffer) {
      ptr = mappedBuffer.mem;
    }
    (growMemViews(), HEAP32)[((params) / 4)] = ptr;
  } else {
    GL.recordError(GL_INVALID_ENUM);
    err("GL_INVALID_ENUM in glGetBufferPointerv");
  }
}

const GL_NO_ERROR = 0;

var _emscripten_glGetError = () => {
  var error = GLctx.getError() || GL.lastError;
  GL.lastError = GL_NO_ERROR;
  return error;
};

function _emscripten_glGetFloatv(name_, p) {
  p = bigintToI53Checked(p);
  return emscriptenWebGLGet(name_, p, EM_FUNC_SIG_PARAM_F);
}

function _emscripten_glGetFragDataLocation(program, name) {
  name = bigintToI53Checked(name);
  return GLctx.getFragDataLocation(GL.programs[program], UTF8ToString(name));
}

function _emscripten_glGetFramebufferAttachmentParameteriv(target, attachment, pname, params) {
  params = bigintToI53Checked(params);
  var result = GLctx.getFramebufferAttachmentParameter(target, attachment, pname);
  if (result instanceof WebGLRenderbuffer || result instanceof WebGLTexture) {
    result = result.name | 0;
  }
  (growMemViews(), HEAP32)[((params) / 4)] = result;
}

var emscriptenWebGLGetIndexed = (target, index, data, type) => {
  if (!data) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  var result = GLctx.getIndexedParameter(target, index);
  var ret;
  switch (typeof result) {
   case "boolean":
    ret = result ? 1 : 0;
    break;

   case "number":
    ret = result;
    break;

   case "object":
    if (result === null) {
      switch (target) {
       case GL_TRANSFORM_FEEDBACK_BUFFER_BINDING:
       case GL_UNIFORM_BUFFER_BINDING:
        ret = 0;
        break;

       default:
        {
          GL.recordError(GL_INVALID_ENUM);
          return;
        }
      }
    } else if (result instanceof WebGLBuffer) {
      ret = result.name | 0;
    } else {
      GL.recordError(GL_INVALID_ENUM);
      return;
    }
    break;

   default:
    GL.recordError(GL_INVALID_ENUM);
    return;
  }
  switch (type) {
   case EM_FUNC_SIG_PARAM_J:
    writeI53ToI64(data, ret);
    break;

   case EM_FUNC_SIG_PARAM_I:
    (growMemViews(), HEAP32)[((data) / 4)] = ret;
    break;

   case EM_FUNC_SIG_PARAM_F:
    (growMemViews(), HEAPF32)[((data) / 4)] = ret;
    break;

   case EM_FUNC_SIG_PARAM_B:
    (growMemViews(), HEAP8)[data] = ret ? 1 : 0;
    break;

   default:
    abort("internal emscriptenWebGLGetIndexed() error, bad type: " + type);
  }
};

function _emscripten_glGetInteger64i_v(target, index, data) {
  data = bigintToI53Checked(data);
  return emscriptenWebGLGetIndexed(target, index, data, EM_FUNC_SIG_PARAM_J);
}

function _emscripten_glGetInteger64v(name_, p) {
  p = bigintToI53Checked(p);
  emscriptenWebGLGet(name_, p, EM_FUNC_SIG_PARAM_J);
}

function _emscripten_glGetIntegeri_v(target, index, data) {
  data = bigintToI53Checked(data);
  return emscriptenWebGLGetIndexed(target, index, data, EM_FUNC_SIG_PARAM_I);
}

function _emscripten_glGetIntegerv(name_, p) {
  p = bigintToI53Checked(p);
  return emscriptenWebGLGet(name_, p, EM_FUNC_SIG_PARAM_I);
}

function _emscripten_glGetInternalformativ(target, internalformat, pname, bufSize, params) {
  params = bigintToI53Checked(params);
  if (bufSize < 0) {
    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  var ret = GLctx.getInternalformatParameter(target, internalformat, pname);
  if (ret === null) return;
  for (var i = 0; i < ret.length && i < bufSize; ++i) {
    (growMemViews(), HEAP32)[(((params) + (i * 4)) / 4)] = ret[i];
  }
}

function _emscripten_glGetProgramBinary(program, bufSize, length, binaryFormat, binary) {
  length = bigintToI53Checked(length);
  binaryFormat = bigintToI53Checked(binaryFormat);
  binary = bigintToI53Checked(binary);
  GL.recordError(GL_INVALID_OPERATION);
}

function _emscripten_glGetProgramInfoLog(program, maxLength, length, infoLog) {
  length = bigintToI53Checked(length);
  infoLog = bigintToI53Checked(infoLog);
  var log = GLctx.getProgramInfoLog(GL.programs[program]);
  if (log === null) log = "(unknown error)";
  var numBytesWrittenExclNull = (maxLength > 0 && infoLog) ? stringToUTF8(log, infoLog, maxLength) : 0;
  if (length) (growMemViews(), HEAP32)[((length) / 4)] = numBytesWrittenExclNull;
}

const GL_ACTIVE_ATTRIBUTES = 35721;

const GL_ACTIVE_ATTRIBUTE_MAX_LENGTH = 35722;

const GL_ACTIVE_UNIFORMS = 35718;

const GL_ACTIVE_UNIFORM_BLOCKS = 35382;

const GL_ACTIVE_UNIFORM_BLOCK_MAX_NAME_LENGTH = 35381;

const GL_ACTIVE_UNIFORM_MAX_LENGTH = 35719;

const GL_INFO_LOG_LENGTH = 35716;

function _emscripten_glGetProgramiv(program, pname, p) {
  p = bigintToI53Checked(p);
  if (!p) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (program >= GL.counter) {
    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  program = GL.programs[program];
  if (pname == GL_INFO_LOG_LENGTH) {
    var log = GLctx.getProgramInfoLog(program);
    if (log === null) log = "(unknown error)";
    (growMemViews(), HEAP32)[((p) / 4)] = log.length + 1;
  } else if (pname == GL_ACTIVE_UNIFORM_MAX_LENGTH) {
    if (!program.maxUniformLength) {
      var numActiveUniforms = GLctx.getProgramParameter(program, GL_ACTIVE_UNIFORMS);
      for (var i = 0; i < numActiveUniforms; ++i) {
        program.maxUniformLength = Math.max(program.maxUniformLength, GLctx.getActiveUniform(program, i).name.length + 1);
      }
    }
    (growMemViews(), HEAP32)[((p) / 4)] = program.maxUniformLength;
  } else if (pname == GL_ACTIVE_ATTRIBUTE_MAX_LENGTH) {
    if (!program.maxAttributeLength) {
      var numActiveAttributes = GLctx.getProgramParameter(program, GL_ACTIVE_ATTRIBUTES);
      for (var i = 0; i < numActiveAttributes; ++i) {
        program.maxAttributeLength = Math.max(program.maxAttributeLength, GLctx.getActiveAttrib(program, i).name.length + 1);
      }
    }
    (growMemViews(), HEAP32)[((p) / 4)] = program.maxAttributeLength;
  } else if (pname == GL_ACTIVE_UNIFORM_BLOCK_MAX_NAME_LENGTH) {
    if (!program.maxUniformBlockNameLength) {
      var numActiveUniformBlocks = GLctx.getProgramParameter(program, GL_ACTIVE_UNIFORM_BLOCKS);
      for (var i = 0; i < numActiveUniformBlocks; ++i) {
        program.maxUniformBlockNameLength = Math.max(program.maxUniformBlockNameLength, GLctx.getActiveUniformBlockName(program, i).length + 1);
      }
    }
    (growMemViews(), HEAP32)[((p) / 4)] = program.maxUniformBlockNameLength;
  } else {
    (growMemViews(), HEAP32)[((p) / 4)] = GLctx.getProgramParameter(program, pname);
  }
}

function _emscripten_glGetQueryObjectuiv(id, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  var query = GL.queries[id];
  var param = GLctx.getQueryParameter(query, pname);
  var ret;
  if (typeof param === "boolean") {
    ret = param ? 1 : 0;
  } else {
    ret = param;
  }
  (growMemViews(), HEAP32)[((params) / 4)] = ret;
}

function _emscripten_glGetQueryiv(target, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAP32)[((params) / 4)] = GLctx.getQuery(target, pname);
}

function _emscripten_glGetRenderbufferParameteriv(target, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAP32)[((params) / 4)] = GLctx.getRenderbufferParameter(target, pname);
}

function _emscripten_glGetSamplerParameterfv(sampler, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAPF32)[((params) / 4)] = GLctx.getSamplerParameter(GL.samplers[sampler], pname);
}

function _emscripten_glGetSamplerParameteriv(sampler, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAP32)[((params) / 4)] = GLctx.getSamplerParameter(GL.samplers[sampler], pname);
}

function _emscripten_glGetShaderInfoLog(shader, maxLength, length, infoLog) {
  length = bigintToI53Checked(length);
  infoLog = bigintToI53Checked(infoLog);
  var log = GLctx.getShaderInfoLog(GL.shaders[shader]);
  if (log === null) log = "(unknown error)";
  var numBytesWrittenExclNull = (maxLength > 0 && infoLog) ? stringToUTF8(log, infoLog, maxLength) : 0;
  if (length) (growMemViews(), HEAP32)[((length) / 4)] = numBytesWrittenExclNull;
}

function _emscripten_glGetShaderPrecisionFormat(shaderType, precisionType, range, precision) {
  range = bigintToI53Checked(range);
  precision = bigintToI53Checked(precision);
  var result = GLctx.getShaderPrecisionFormat(shaderType, precisionType);
  (growMemViews(), HEAP32)[((range) / 4)] = result.rangeMin;
  (growMemViews(), HEAP32)[(((range) + (4)) / 4)] = result.rangeMax;
  (growMemViews(), HEAP32)[((precision) / 4)] = result.precision;
}

function _emscripten_glGetShaderSource(shader, bufSize, length, source) {
  length = bigintToI53Checked(length);
  source = bigintToI53Checked(source);
  var result = GLctx.getShaderSource(GL.shaders[shader]);
  if (!result) return;

  var numBytesWrittenExclNull = (bufSize > 0 && source) ? stringToUTF8(result, source, bufSize) : 0;
  if (length) (growMemViews(), HEAP32)[((length) / 4)] = numBytesWrittenExclNull;
}

const GL_SHADER_SOURCE_LENGTH = 35720;

function _emscripten_glGetShaderiv(shader, pname, p) {
  p = bigintToI53Checked(p);
  if (!p) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (pname == GL_INFO_LOG_LENGTH) {
    var log = GLctx.getShaderInfoLog(GL.shaders[shader]);
    if (log === null) log = "(unknown error)";




    var logLength = log ? log.length + 1 : 0;
    (growMemViews(), HEAP32)[((p) / 4)] = logLength;
  } else if (pname == GL_SHADER_SOURCE_LENGTH) {
    var source = GLctx.getShaderSource(GL.shaders[shader]);


    var sourceLength = source ? source.length + 1 : 0;
    (growMemViews(), HEAP32)[((p) / 4)] = sourceLength;
  } else {
    (growMemViews(), HEAP32)[((p) / 4)] = GLctx.getShaderParameter(GL.shaders[shader], pname);
  }
}

const GL_EXTENSIONS = 7939;

const GL_RENDERER = 7937;

const GL_SHADING_LANGUAGE_VERSION = 35724;

const GL_UNMASKED_RENDERER_WEBGL = 37446;

const GL_UNMASKED_VENDOR_WEBGL = 37445;

const GL_VENDOR = 7936;

const GL_VERSION = 7938;

var stringToNewUTF8 = str => {
  var size = lengthBytesUTF8(str) + 1;
  var ret = _malloc(size);
  if (ret) stringToUTF8(str, ret, size);
  return ret;
};

function _emscripten_glGetString(name_) {
  var ret = ((() => {
    var ret = GL.stringCache[name_];
    if (!ret) {
      switch (name_) {
       case GL_EXTENSIONS:
        ret = stringToNewUTF8(webglGetExtensions().join(" "));
        break;

       case GL_VENDOR:
       case GL_RENDERER:
       case GL_UNMASKED_VENDOR_WEBGL:
       case GL_UNMASKED_RENDERER_WEBGL:
        var s = GLctx.getParameter(name_);
        if (!s) {
          GL.recordError(GL_INVALID_ENUM);
        }
        ret = s ? stringToNewUTF8(s) : 0;
        break;

       case GL_VERSION:
        var webGLVersion = GLctx.getParameter(GL_VERSION);

        var glVersion = `OpenGL ES 2.0 (${webGLVersion})`;
        if (true) glVersion = `OpenGL ES 3.0 (${webGLVersion})`;
        ret = stringToNewUTF8(glVersion);
        break;

       case GL_SHADING_LANGUAGE_VERSION:
        var glslVersion = GLctx.getParameter(GL_SHADING_LANGUAGE_VERSION);

        var ver_re = /^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/;
        var ver_num = glslVersion.match(ver_re);
        if (ver_num !== null) {
          if (ver_num[1].length == 3) ver_num[1] = ver_num[1] + "0";

          glslVersion = `OpenGL ES GLSL ES ${ver_num[1]} (${glslVersion})`;
        }
        ret = stringToNewUTF8(glslVersion);
        break;

       default:
        GL.recordError(GL_INVALID_ENUM);
      }
      GL.stringCache[name_] = ret;
    }
    return ret;
  }))();
  return BigInt(ret);
}

function _emscripten_glGetStringi(name, index) {
  var ret = ((() => {
    if (GL.currentContext.version < 2) {
      GL.recordError(GL_INVALID_OPERATION);

      return 0;
    }
    var stringiCache = GL.stringiCache[name];
    if (stringiCache) {
      if (index < 0 || index >= stringiCache.length) {
        GL.recordError(GL_INVALID_VALUE);
        return 0;
      }
      return stringiCache[index];
    }
    switch (name) {
     case GL_EXTENSIONS:
      var exts = webglGetExtensions().map(stringToNewUTF8);
      stringiCache = GL.stringiCache[name] = exts;
      if (index < 0 || index >= stringiCache.length) {
        GL.recordError(GL_INVALID_VALUE);
        return 0;
      }
      return stringiCache[index];

     default:
      GL.recordError(GL_INVALID_ENUM);
      return 0;
    }
  }))();
  return BigInt(ret);
}

function _emscripten_glGetSynciv(sync, pname, bufSize, length, values) {
  sync = bigintToI53Checked(sync);
  length = bigintToI53Checked(length);
  values = bigintToI53Checked(values);
  if (bufSize < 0) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (!values) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  var ret = GLctx.getSyncParameter(GL.syncs[sync], pname);
  if (ret !== null) {
    (growMemViews(), HEAP32)[((values) / 4)] = ret;
    if (length) (growMemViews(), HEAP32)[((length) / 4)] = 1;
  }
}

function _emscripten_glGetTexParameterfv(target, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAPF32)[((params) / 4)] = GLctx.getTexParameter(target, pname);
}

function _emscripten_glGetTexParameteriv(target, pname, params) {
  params = bigintToI53Checked(params);
  if (!params) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  (growMemViews(), HEAP32)[((params) / 4)] = GLctx.getTexParameter(target, pname);
}

function _emscripten_glGetTransformFeedbackVarying(program, index, bufSize, length, size, type, name) {
  length = bigintToI53Checked(length);
  size = bigintToI53Checked(size);
  type = bigintToI53Checked(type);
  name = bigintToI53Checked(name);
  program = GL.programs[program];
  var info = GLctx.getTransformFeedbackVarying(program, index);
  if (!info) return;

  if (name && bufSize > 0) {
    var numBytesWrittenExclNull = stringToUTF8(info.name, name, bufSize);
    if (length) (growMemViews(), HEAP32)[((length) / 4)] = numBytesWrittenExclNull;
  } else {
    if (length) (growMemViews(), HEAP32)[((length) / 4)] = 0;
  }
  if (size) (growMemViews(), HEAP32)[((size) / 4)] = info.size;
  if (type) (growMemViews(), HEAP32)[((type) / 4)] = info.type;
}

function _emscripten_glGetUniformBlockIndex(program, uniformBlockName) {
  uniformBlockName = bigintToI53Checked(uniformBlockName);
  return GLctx.getUniformBlockIndex(GL.programs[program], UTF8ToString(uniformBlockName));
}

function _emscripten_glGetUniformIndices(program, uniformCount, uniformNames, uniformIndices) {
  uniformNames = bigintToI53Checked(uniformNames);
  uniformIndices = bigintToI53Checked(uniformIndices);
  if (!uniformIndices) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (uniformCount > 0 && (uniformNames == 0 || uniformIndices == 0)) {
    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  program = GL.programs[program];
  var names = [];
  for (var i = 0; i < uniformCount; i++) names.push(UTF8ToString(Number((growMemViews(),
  HEAPU64)[(((uniformNames) + (i * 8)) / 8)])));
  var result = GLctx.getUniformIndices(program, names);
  if (!result) return;

  var len = result.length;
  for (var i = 0; i < len; i++) {
    (growMemViews(), HEAP32)[(((uniformIndices) + (i * 4)) / 4)] = result[i];
  }
}

  var jstoi_q = str => parseInt(str);

  var webglGetLeftBracePos = name => name.slice(-1) == "]" && name.lastIndexOf("[");

var webglPrepareUniformLocationsBeforeFirstUse = program => {
  var uniformLocsById = program.uniformLocsById,
  uniformSizeAndIdsByName = program.uniformSizeAndIdsByName,
  i, j;


  if (!uniformLocsById) {

    program.uniformLocsById = uniformLocsById = {};

    program.uniformArrayNamesById = {};
    var numActiveUniforms = GLctx.getProgramParameter(program, GL_ACTIVE_UNIFORMS);
    for (i = 0; i < numActiveUniforms; ++i) {
      var u = GLctx.getActiveUniform(program, i);
      var nm = u.name;
      var sz = u.size;
      var lb = webglGetLeftBracePos(nm);
      var arrayName = lb > 0 ? nm.slice(0, lb) : nm;

      var id = program.uniformIdCounter;
      program.uniformIdCounter += sz;





      uniformSizeAndIdsByName[arrayName] = [ sz, id ];


      for (j = 0; j < sz; ++j) {
        uniformLocsById[id] = j;
        program.uniformArrayNamesById[id++] = arrayName;
      }
    }
  }
};

function _emscripten_glGetUniformLocation(program, name) {
  name = bigintToI53Checked(name);
  name = UTF8ToString(name);
  if (program = GL.programs[program]) {
    webglPrepareUniformLocationsBeforeFirstUse(program);
    var uniformLocsById = program.uniformLocsById;

    var arrayIndex = 0;
    var uniformBaseName = name;








    var leftBrace = webglGetLeftBracePos(name);

    if (leftBrace > 0) {
      arrayIndex = jstoi_q(name.slice(leftBrace + 1)) >>> 0;

      uniformBaseName = name.slice(0, leftBrace);
    }


    var sizeAndId = program.uniformSizeAndIdsByName[uniformBaseName];



    if (sizeAndId && arrayIndex < sizeAndId[0]) {
      arrayIndex += sizeAndId[1];

      if ((uniformLocsById[arrayIndex] = uniformLocsById[arrayIndex] || GLctx.getUniformLocation(program, name))) {
        return arrayIndex;
      }
    }
  } else {



    GL.recordError(GL_INVALID_VALUE);
  }
  return -1;
}

var webglGetProgramUniformLocation = (program, location) => {
  if (program) {
    var webglLoc = program.uniformLocsById[location];




    if (typeof webglLoc === "number") {
      program.uniformLocsById[location] = webglLoc = GLctx.getUniformLocation(program, program.uniformArrayNamesById[location] + (webglLoc > 0 ? `[${webglLoc}]` : ""));
    }

    return webglLoc;
  } else {
    GL.recordError(GL_INVALID_OPERATION);
  }
};

  var emscriptenWebGLGetUniform = (program, location, params, type) => {
  if (!params) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  program = GL.programs[program];
  webglPrepareUniformLocationsBeforeFirstUse(program);
  var data = GLctx.getUniform(program, webglGetProgramUniformLocation(program, location));
  if (typeof data === "number" || typeof data === "boolean") {
    switch (type) {
     case EM_FUNC_SIG_PARAM_I:
      (growMemViews(), HEAP32)[((params) / 4)] = data;
      break;

     case EM_FUNC_SIG_PARAM_F:
      (growMemViews(), HEAPF32)[((params) / 4)] = data;
      break;
    }
  } else {
    for (var i = 0; i < data.length; i++) {
      switch (type) {
       case EM_FUNC_SIG_PARAM_I:
        (growMemViews(), HEAP32)[(((params) + (i * 4)) / 4)] = data[i];
        break;

       case EM_FUNC_SIG_PARAM_F:
        (growMemViews(), HEAPF32)[(((params) + (i * 4)) / 4)] = data[i];
        break;
      }
    }
  }
};

function _emscripten_glGetUniformfv(program, location, params) {
  params = bigintToI53Checked(params);
  emscriptenWebGLGetUniform(program, location, params, EM_FUNC_SIG_PARAM_F);
}

function _emscripten_glGetUniformiv(program, location, params) {
  params = bigintToI53Checked(params);
  emscriptenWebGLGetUniform(program, location, params, EM_FUNC_SIG_PARAM_I);
}

function _emscripten_glGetUniformuiv(program, location, params) {
  params = bigintToI53Checked(params);
  return emscriptenWebGLGetUniform(program, location, params, EM_FUNC_SIG_PARAM_I);
}

const EM_FUNC_SIG_PARAM_F2I = 5;

  var emscriptenWebGLGetVertexAttrib = (index, pname, params, type) => {
  if (!params) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (GL.currentContext.clientBuffers[index].enabled) {
    err("glGetVertexAttrib*v on client-side array: not supported, bad data returned");
  }
  var data = GLctx.getVertexAttrib(index, pname);
  if (pname == GL_VERTEX_ATTRIB_ARRAY_BUFFER_BINDING) {
    (growMemViews(), HEAP32)[((params) / 4)] = data && data["name"];
  } else if (typeof data === "number" || typeof data === "boolean") {
    switch (type) {
     case EM_FUNC_SIG_PARAM_I:
      (growMemViews(), HEAP32)[((params) / 4)] = data;
      break;

     case EM_FUNC_SIG_PARAM_F:
      (growMemViews(), HEAPF32)[((params) / 4)] = data;
      break;

     case EM_FUNC_SIG_PARAM_F2I:
      (growMemViews(), HEAP32)[((params) / 4)] = Math.fround(data);
      break;
    }
  } else {
    for (var i = 0; i < data.length; i++) {
      switch (type) {
       case EM_FUNC_SIG_PARAM_I:
        (growMemViews(), HEAP32)[(((params) + (i * 4)) / 4)] = data[i];
        break;

       case EM_FUNC_SIG_PARAM_F:
        (growMemViews(), HEAPF32)[(((params) + (i * 4)) / 4)] = data[i];
        break;

       case EM_FUNC_SIG_PARAM_F2I:
        (growMemViews(), HEAP32)[(((params) + (i * 4)) / 4)] = Math.fround(data[i]);
        break;
      }
    }
  }
};

function _emscripten_glGetVertexAttribIiv(index, pname, params) {
  params = bigintToI53Checked(params);


  emscriptenWebGLGetVertexAttrib(index, pname, params, EM_FUNC_SIG_PARAM_I);
}

function _emscripten_glGetVertexAttribPointerv(index, pname, pointer) {
  pointer = bigintToI53Checked(pointer);
  if (!pointer) {



    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  if (GL.currentContext.clientBuffers[index].enabled) {
    err("glGetVertexAttribPointer on client-side array: not supported, bad data returned");
  }
  (growMemViews(), HEAP32)[((pointer) / 4)] = GLctx.getVertexAttribOffset(index, pname);
}

function _emscripten_glGetVertexAttribfv(index, pname, params) {
  params = bigintToI53Checked(params);



  emscriptenWebGLGetVertexAttrib(index, pname, params, EM_FUNC_SIG_PARAM_F);
}

function _emscripten_glGetVertexAttribiv(index, pname, params) {
  params = bigintToI53Checked(params);



  emscriptenWebGLGetVertexAttrib(index, pname, params, EM_FUNC_SIG_PARAM_F2I);
}

var _emscripten_glHint = (x0, x1) => GLctx.hint(x0, x1);

function _emscripten_glInvalidateFramebuffer(target, numAttachments, attachments) {
  attachments = bigintToI53Checked(attachments);
  var list = tempFixedLengthArray[numAttachments];
  for (var i = 0; i < numAttachments; i++) {
    list[i] = (growMemViews(), HEAP32)[(((attachments) + (i * 4)) / 4)];
  }
  GLctx.invalidateFramebuffer(target, list);
}

function _emscripten_glInvalidateSubFramebuffer(target, numAttachments, attachments, x, y, width, height) {
  attachments = bigintToI53Checked(attachments);
  var list = tempFixedLengthArray[numAttachments];
  for (var i = 0; i < numAttachments; i++) {
    list[i] = (growMemViews(), HEAP32)[(((attachments) + (i * 4)) / 4)];
  }
  GLctx.invalidateSubFramebuffer(target, list, x, y, width, height);
}

var _emscripten_glIsBuffer = buffer => {
  var b = GL.buffers[buffer];
  if (!b) return 0;
  return GLctx.isBuffer(b);
};

var _emscripten_glIsEnabled = x0 => GLctx.isEnabled(x0);

var _emscripten_glIsFramebuffer = framebuffer => {
  var fb = GL.framebuffers[framebuffer];
  if (!fb) return 0;
  return GLctx.isFramebuffer(fb);
};

var _emscripten_glIsProgram = program => {
  program = GL.programs[program];
  if (!program) return 0;
  return GLctx.isProgram(program);
};

var _emscripten_glIsQuery = id => {
  var query = GL.queries[id];
  if (!query) return 0;
  return GLctx.isQuery(query);
};

var _emscripten_glIsRenderbuffer = renderbuffer => {
  var rb = GL.renderbuffers[renderbuffer];
  if (!rb) return 0;
  return GLctx.isRenderbuffer(rb);
};

var _emscripten_glIsSampler = id => {
  var sampler = GL.samplers[id];
  if (!sampler) return 0;
  return GLctx.isSampler(sampler);
};

var _emscripten_glIsShader = shader => {
  var s = GL.shaders[shader];
  if (!s) return 0;
  return GLctx.isShader(s);
};

function _emscripten_glIsSync(sync) {
  sync = bigintToI53Checked(sync);
  return GLctx.isSync(GL.syncs[sync]);
}

var _emscripten_glIsTexture = id => {
  var texture = GL.textures[id];
  if (!texture) return 0;
  return GLctx.isTexture(texture);
};

var _emscripten_glIsTransformFeedback = id => GLctx.isTransformFeedback(GL.transformFeedbacks[id]);

var _emscripten_glIsVertexArray = array => {
  var vao = GL.vaos[array];
  if (!vao) return 0;
  return GLctx.isVertexArray(vao);
};

var _emscripten_glLineWidth = x0 => GLctx.lineWidth(x0);

var _emscripten_glLinkProgram = program => {
  program = GL.programs[program];
  GLctx.linkProgram(program);

  program.uniformLocsById = 0;

  program.uniformSizeAndIdsByName = {};
};

const GL_MAP_INVALIDATE_BUFFER_BIT = 8;

const GL_MAP_INVALIDATE_RANGE_BIT = 4;

const GL_MAP_READ_BIT = 1;

const GL_MAP_UNSYNCHRONIZED_BIT = 32;

const GL_MAP_WRITE_BIT = 2;

function _emscripten_glMapBufferRange(target, offset, length, access) {
  offset = bigintToI53Checked(offset);
  length = bigintToI53Checked(length);
  var ret = ((() => {
    if ((access & (GL_MAP_READ_BIT | GL_MAP_UNSYNCHRONIZED_BIT)) != 0) {
      err("glMapBufferRange access does not support MAP_READ or MAP_UNSYNCHRONIZED");
      return 0;
    }
    if ((access & GL_MAP_WRITE_BIT) == 0) {
      err("glMapBufferRange access must include MAP_WRITE");
      return 0;
    }
    if ((access & (GL_MAP_INVALIDATE_BUFFER_BIT | GL_MAP_INVALIDATE_RANGE_BIT)) == 0) {
      err("glMapBufferRange access must include INVALIDATE_BUFFER or INVALIDATE_RANGE");
      return 0;
    }
    if (!emscriptenWebGLValidateMapBufferTarget(target)) {
      GL.recordError(GL_INVALID_ENUM);
      err("GL_INVALID_ENUM in glMapBufferRange");
      return 0;
    }
    var mem = _malloc(length), binding = emscriptenWebGLGetBufferBinding(target);
    if (!mem) return 0;
    binding = GL.mappedBuffers[binding] ??= {};
    binding.offset = offset;
    binding.length = length;
    binding.mem = mem;
    binding.access = access;
    return mem;
  }))();
  return BigInt(ret);
}

var _emscripten_glPauseTransformFeedback = () => GLctx.pauseTransformFeedback();

const GL_PACK_ROW_LENGTH = 3330;

const GL_UNPACK_ALIGNMENT = 3317;

const GL_UNPACK_ROW_LENGTH = 3314;

var _emscripten_glPixelStorei = (pname, param) => {
  if (pname == GL_UNPACK_ALIGNMENT) {
    GL.unpackAlignment = param;
  } else if (pname == GL_UNPACK_ROW_LENGTH) {
    GL.unpackRowLength = param;
  } else if (pname == GL_PACK_ROW_LENGTH) {
    GL.packRowLength = param;
  }
  GLctx.pixelStorei(pname, param);
};

var _emscripten_glPolygonOffset = (x0, x1) => GLctx.polygonOffset(x0, x1);

function _emscripten_glProgramBinary(program, binaryFormat, binary, length) {
  binary = bigintToI53Checked(binary);
  GL.recordError(GL_INVALID_ENUM);
}

var _emscripten_glProgramParameteri = (program, pname, value) => {
  GL.recordError(GL_INVALID_ENUM);
};

var _emscripten_glReadBuffer = x0 => GLctx.readBuffer(x0);

const GL_DEPTH_COMPONENT = 6402;

var colorChannelsInGlTextureFormat = format => {




  var colorChannels = {


    5: 3,
    6: 4,

    8: 2,
    29502: 3,
    29504: 4,

    26917: 2,
    26918: 2,

    29846: 3,
    29847: 4
  };
  return colorChannels[format - GL_DEPTH_COMPONENT] || 1;
};

var computeUnpackAlignedImageSize = (width, height, sizePerPixel) => {
  function roundedToNextMultipleOf(x, y) {
    return (x + y - 1) & -y;
  }
  var plainRowSize = (GL.unpackRowLength || width) * sizePerPixel;
  var alignedRowSize = roundedToNextMultipleOf(plainRowSize, GL.unpackAlignment);
  return height * alignedRowSize;
};

const GL_BYTE = 5120;

const GL_INT = 5124;

const GL_SHORT = 5122;

const GL_UNSIGNED_INT_10F_11F_11F_REV = 35899;

const GL_UNSIGNED_INT_24_8 = 34042;

const GL_UNSIGNED_INT_2_10_10_10_REV = 33640;

const GL_UNSIGNED_INT_5_9_9_9_REV = 35902;

  var HEAPU16;

var heapObjectForWebGLType = type => {




  type -= GL_BYTE;
  if (type == GL_BYTE - GL_BYTE) return growMemViews(), HEAP8;
  if (type == GL_UNSIGNED_BYTE - GL_BYTE) return growMemViews(), HEAPU8;
  if (type == GL_SHORT - GL_BYTE) return growMemViews(), HEAP16;
  if (type == GL_INT - GL_BYTE) return growMemViews(), HEAP32;
  if (type == GL_FLOAT - GL_BYTE) return growMemViews(), HEAPF32;
  if (type == GL_UNSIGNED_INT - GL_BYTE || type == GL_UNSIGNED_INT_24_8 - GL_BYTE || type == GL_UNSIGNED_INT_2_10_10_10_REV - GL_BYTE || type == GL_UNSIGNED_INT_10F_11F_11F_REV - GL_BYTE || type == GL_UNSIGNED_INT_5_9_9_9_REV - GL_BYTE) return growMemViews(),
  HEAPU32;
  return growMemViews(), HEAPU16;
};

var toTypedArrayIndex = (pointer, heap) => pointer / heap.BYTES_PER_ELEMENT;

var emscriptenWebGLGetTexPixelData = (type, format, width, height, pixels) => {
  var heap = heapObjectForWebGLType(type);
  var sizePerPixel = colorChannelsInGlTextureFormat(format) * heap.BYTES_PER_ELEMENT;
  var bytes = computeUnpackAlignedImageSize(width, height, sizePerPixel);
  return heap.subarray(toTypedArrayIndex(pixels, heap), toTypedArrayIndex(pixels + bytes, heap));
};

function _emscripten_glReadPixels(x, y, width, height, format, type, pixels) {
  pixels = bigintToI53Checked(pixels);
  if (true) {
    if (GLctx.currentPixelPackBufferBinding) {
      GLctx.readPixels(x, y, width, height, format, type, pixels);
      return;
    }
  }
  var stride = Math.max(width, GL.packRowLength);
  var pixelData = emscriptenWebGLGetTexPixelData(type, format, stride, height, pixels);
  if (!pixelData) {
    GL.recordError(GL_INVALID_ENUM);
    return;
  }
  GLctx.readPixels(x, y, width, height, format, type, pixelData);
}

var _emscripten_glReleaseShaderCompiler = () => {};

var _emscripten_glRenderbufferStorage = (x0, x1, x2, x3) => GLctx.renderbufferStorage(x0, x1, x2, x3);

var _emscripten_glRenderbufferStorageMultisample = (x0, x1, x2, x3, x4) => GLctx.renderbufferStorageMultisample(x0, x1, x2, x3, x4);

var _emscripten_glResumeTransformFeedback = () => GLctx.resumeTransformFeedback();

var _emscripten_glSampleCoverage = (value, invert) => {
  GLctx.sampleCoverage(value, !!invert);
};

var _emscripten_glSamplerParameterf = (sampler, pname, param) => {
  GLctx.samplerParameterf(GL.samplers[sampler], pname, param);
};

function _emscripten_glSamplerParameterfv(sampler, pname, params) {
  params = bigintToI53Checked(params);
  var param = (growMemViews(), HEAPF32)[((params) / 4)];
  GLctx.samplerParameterf(GL.samplers[sampler], pname, param);
}

var _emscripten_glSamplerParameteri = (sampler, pname, param) => {
  GLctx.samplerParameteri(GL.samplers[sampler], pname, param);
};

function _emscripten_glSamplerParameteriv(sampler, pname, params) {
  params = bigintToI53Checked(params);
  var param = (growMemViews(), HEAP32)[((params) / 4)];
  GLctx.samplerParameteri(GL.samplers[sampler], pname, param);
}

var _emscripten_glScissor = (x0, x1, x2, x3) => GLctx.scissor(x0, x1, x2, x3);

function _emscripten_glShaderBinary(count, shaders, binaryformat, binary, length) {
  shaders = bigintToI53Checked(shaders);
  binary = bigintToI53Checked(binary);
  GL.recordError(GL_INVALID_ENUM);
}

function _emscripten_glShaderSource(shader, count, string, length) {
  string = bigintToI53Checked(string);
  length = bigintToI53Checked(length);
  var source = GL.getSource(shader, count, string, length);
  GLctx.shaderSource(GL.shaders[shader], source);
}

var _emscripten_glStencilFunc = (x0, x1, x2) => GLctx.stencilFunc(x0, x1, x2);

var _emscripten_glStencilFuncSeparate = (x0, x1, x2, x3) => GLctx.stencilFuncSeparate(x0, x1, x2, x3);

var _emscripten_glStencilMask = x0 => GLctx.stencilMask(x0);

var _emscripten_glStencilMaskSeparate = (x0, x1) => GLctx.stencilMaskSeparate(x0, x1);

var _emscripten_glStencilOp = (x0, x1, x2) => GLctx.stencilOp(x0, x1, x2);

var _emscripten_glStencilOpSeparate = (x0, x1, x2, x3) => GLctx.stencilOpSeparate(x0, x1, x2, x3);

function _emscripten_glTexImage2D(target, level, internalFormat, width, height, border, format, type, pixels) {
  pixels = bigintToI53Checked(pixels);
  if (true) {
    if (GLctx.currentPixelUnpackBufferBinding) {
      GLctx.texImage2D(target, level, internalFormat, width, height, border, format, type, pixels);
      return;
    }
  }
  var pixelData = pixels ? emscriptenWebGLGetTexPixelData(type, format, width, height, pixels) : null;
  GLctx.texImage2D(target, level, internalFormat, width, height, border, format, type, pixelData);
}

function _emscripten_glTexImage3D(target, level, internalFormat, width, height, depth, border, format, type, pixels) {
  pixels = bigintToI53Checked(pixels);
  if (GLctx.currentPixelUnpackBufferBinding) {
    GLctx.texImage3D(target, level, internalFormat, width, height, depth, border, format, type, pixels);
  } else if (pixels) {
    var heap = heapObjectForWebGLType(type);
    var pixelData = emscriptenWebGLGetTexPixelData(type, format, width, height * depth, pixels);
    GLctx.texImage3D(target, level, internalFormat, width, height, depth, border, format, type, pixelData);
  } else {
    GLctx.texImage3D(target, level, internalFormat, width, height, depth, border, format, type, null);
  }
}

var _emscripten_glTexParameterf = (x0, x1, x2) => GLctx.texParameterf(x0, x1, x2);

function _emscripten_glTexParameterfv(target, pname, params) {
  params = bigintToI53Checked(params);
  var param = (growMemViews(), HEAPF32)[((params) / 4)];
  GLctx.texParameterf(target, pname, param);
}

var _emscripten_glTexParameteri = (x0, x1, x2) => GLctx.texParameteri(x0, x1, x2);

function _emscripten_glTexParameteriv(target, pname, params) {
  params = bigintToI53Checked(params);
  var param = (growMemViews(), HEAP32)[((params) / 4)];
  GLctx.texParameteri(target, pname, param);
}

var _emscripten_glTexStorage2D = (x0, x1, x2, x3, x4) => GLctx.texStorage2D(x0, x1, x2, x3, x4);

var _emscripten_glTexStorage3D = (x0, x1, x2, x3, x4, x5) => GLctx.texStorage3D(x0, x1, x2, x3, x4, x5);

function _emscripten_glTexSubImage2D(target, level, xoffset, yoffset, width, height, format, type, pixels) {
  pixels = bigintToI53Checked(pixels);
  if (true) {
    if (GLctx.currentPixelUnpackBufferBinding) {
      GLctx.texSubImage2D(target, level, xoffset, yoffset, width, height, format, type, pixels);
      return;
    }
  }
  var pixelData = pixels ? emscriptenWebGLGetTexPixelData(type, format, width, height, pixels) : null;
  GLctx.texSubImage2D(target, level, xoffset, yoffset, width, height, format, type, pixelData);
}

function _emscripten_glTexSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, pixels) {
  pixels = bigintToI53Checked(pixels);
  if (GLctx.currentPixelUnpackBufferBinding) {
    GLctx.texSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, pixels);
  } else if (pixels) {
    var heap = heapObjectForWebGLType(type);
    var pixelData = emscriptenWebGLGetTexPixelData(type, format, width, height * depth, pixels);
    GLctx.texSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, pixelData);
  } else {
    GLctx.texSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, null);
  }
}

function _emscripten_glTransformFeedbackVaryings(program, count, varyings, bufferMode) {
  varyings = bigintToI53Checked(varyings);
  program = GL.programs[program];
  var vars = [];
  for (var i = 0; i < count; i++) vars.push(UTF8ToString(Number((growMemViews(), HEAPU64)[(((varyings) + (i * 8)) / 8)])));
  GLctx.transformFeedbackVaryings(program, vars, bufferMode);
}

var webglGetUniformLocation = location => webglGetProgramUniformLocation(GLctx.currentProgram, location);

var _emscripten_glUniform1f = (location, v0) => {
  GLctx.uniform1f(webglGetUniformLocation(location), v0);
};

const GL_POOL_TEMP_BUFFERS_SIZE = 288;

var miniTempWebGLFloatBuffers = [];

function _emscripten_glUniform1fv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE) {

    var view = miniTempWebGLFloatBuffers[count];
    for (var i = 0; i < count; ++i) {
      view[i] = (growMemViews(), HEAPF32)[(((value) + (4 * i)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 4) / 4));
  }
  GLctx.uniform1fv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform1i = (location, v0) => {
  GLctx.uniform1i(webglGetUniformLocation(location), v0);
};

var miniTempWebGLIntBuffers = [];

function _emscripten_glUniform1iv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE) {

    var view = miniTempWebGLIntBuffers[count];
    for (var i = 0; i < count; ++i) {
      view[i] = (growMemViews(), HEAP32)[(((value) + (4 * i)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAP32).subarray(((value) / 4), ((value + count * 4) / 4));
  }
  GLctx.uniform1iv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform1ui = (location, v0) => {
  GLctx.uniform1ui(webglGetUniformLocation(location), v0);
};

function _emscripten_glUniform1uiv(location, count, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniform1uiv(webglGetUniformLocation(location), (growMemViews(), HEAPU32), ((value) / 4), count);
}

var _emscripten_glUniform2f = (location, v0, v1) => {
  GLctx.uniform2f(webglGetUniformLocation(location), v0, v1);
};

function _emscripten_glUniform2fv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 2) {

    count *= 2;
    var view = miniTempWebGLFloatBuffers[count];
    for (var i = 0; i < count; i += 2) {
      view[i] = (growMemViews(), HEAPF32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 4)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 8) / 4));
  }
  GLctx.uniform2fv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform2i = (location, v0, v1) => {
  GLctx.uniform2i(webglGetUniformLocation(location), v0, v1);
};

function _emscripten_glUniform2iv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 2) {

    count *= 2;
    var view = miniTempWebGLIntBuffers[count];
    for (var i = 0; i < count; i += 2) {
      view[i] = (growMemViews(), HEAP32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAP32)[(((value) + (4 * i + 4)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAP32).subarray(((value) / 4), ((value + count * 8) / 4));
  }
  GLctx.uniform2iv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform2ui = (location, v0, v1) => {
  GLctx.uniform2ui(webglGetUniformLocation(location), v0, v1);
};

function _emscripten_glUniform2uiv(location, count, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniform2uiv(webglGetUniformLocation(location), (growMemViews(), HEAPU32), ((value) / 4), count * 2);
}

var _emscripten_glUniform3f = (location, v0, v1, v2) => {
  GLctx.uniform3f(webglGetUniformLocation(location), v0, v1, v2);
};

function _emscripten_glUniform3fv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 3) {

    count *= 3;
    var view = miniTempWebGLFloatBuffers[count];
    for (var i = 0; i < count; i += 3) {
      view[i] = (growMemViews(), HEAPF32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 4)) / 4)];
      view[i + 2] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 8)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 12) / 4));
  }
  GLctx.uniform3fv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform3i = (location, v0, v1, v2) => {
  GLctx.uniform3i(webglGetUniformLocation(location), v0, v1, v2);
};

function _emscripten_glUniform3iv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 3) {

    count *= 3;
    var view = miniTempWebGLIntBuffers[count];
    for (var i = 0; i < count; i += 3) {
      view[i] = (growMemViews(), HEAP32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAP32)[(((value) + (4 * i + 4)) / 4)];
      view[i + 2] = (growMemViews(), HEAP32)[(((value) + (4 * i + 8)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAP32).subarray(((value) / 4), ((value + count * 12) / 4));
  }
  GLctx.uniform3iv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform3ui = (location, v0, v1, v2) => {
  GLctx.uniform3ui(webglGetUniformLocation(location), v0, v1, v2);
};

function _emscripten_glUniform3uiv(location, count, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniform3uiv(webglGetUniformLocation(location), (growMemViews(), HEAPU32), ((value) / 4), count * 3);
}

var _emscripten_glUniform4f = (location, v0, v1, v2, v3) => {
  GLctx.uniform4f(webglGetUniformLocation(location), v0, v1, v2, v3);
};

function _emscripten_glUniform4fv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 4) {

    var view = miniTempWebGLFloatBuffers[4 * count];

    var heap = (growMemViews(), HEAPF32);
    value = ((value) / 4);
    count *= 4;
    for (var i = 0; i < count; i += 4) {
      var dst = value + i;
      view[i] = heap[dst];
      view[i + 1] = heap[dst + 1];
      view[i + 2] = heap[dst + 2];
      view[i + 3] = heap[dst + 3];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 16) / 4));
  }
  GLctx.uniform4fv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform4i = (location, v0, v1, v2, v3) => {
  GLctx.uniform4i(webglGetUniformLocation(location), v0, v1, v2, v3);
};

function _emscripten_glUniform4iv(location, count, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 4) {

    count *= 4;
    var view = miniTempWebGLIntBuffers[count];
    for (var i = 0; i < count; i += 4) {
      view[i] = (growMemViews(), HEAP32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAP32)[(((value) + (4 * i + 4)) / 4)];
      view[i + 2] = (growMemViews(), HEAP32)[(((value) + (4 * i + 8)) / 4)];
      view[i + 3] = (growMemViews(), HEAP32)[(((value) + (4 * i + 12)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAP32).subarray(((value) / 4), ((value + count * 16) / 4));
  }
  GLctx.uniform4iv(webglGetUniformLocation(location), view);
}

var _emscripten_glUniform4ui = (location, v0, v1, v2, v3) => {
  GLctx.uniform4ui(webglGetUniformLocation(location), v0, v1, v2, v3);
};

function _emscripten_glUniform4uiv(location, count, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniform4uiv(webglGetUniformLocation(location), (growMemViews(), HEAPU32), ((value) / 4), count * 4);
}

var _emscripten_glUniformBlockBinding = (program, uniformBlockIndex, uniformBlockBinding) => {
  program = GL.programs[program];
  GLctx.uniformBlockBinding(program, uniformBlockIndex, uniformBlockBinding);
};

function _emscripten_glUniformMatrix2fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 4) {

    count *= 4;
    var view = miniTempWebGLFloatBuffers[count];
    for (var i = 0; i < count; i += 4) {
      view[i] = (growMemViews(), HEAPF32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 4)) / 4)];
      view[i + 2] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 8)) / 4)];
      view[i + 3] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 12)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 16) / 4));
  }
  GLctx.uniformMatrix2fv(webglGetUniformLocation(location), !!transpose, view);
}

function _emscripten_glUniformMatrix2x3fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniformMatrix2x3fv(webglGetUniformLocation(location), !!transpose, (growMemViews(),
  HEAPF32), ((value) / 4), count * 6);
}

function _emscripten_glUniformMatrix2x4fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniformMatrix2x4fv(webglGetUniformLocation(location), !!transpose, (growMemViews(),
  HEAPF32), ((value) / 4), count * 8);
}

function _emscripten_glUniformMatrix3fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 9) {

    count *= 9;
    var view = miniTempWebGLFloatBuffers[count];
    for (var i = 0; i < count; i += 9) {
      view[i] = (growMemViews(), HEAPF32)[(((value) + (4 * i)) / 4)];
      view[i + 1] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 4)) / 4)];
      view[i + 2] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 8)) / 4)];
      view[i + 3] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 12)) / 4)];
      view[i + 4] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 16)) / 4)];
      view[i + 5] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 20)) / 4)];
      view[i + 6] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 24)) / 4)];
      view[i + 7] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 28)) / 4)];
      view[i + 8] = (growMemViews(), HEAPF32)[(((value) + (4 * i + 32)) / 4)];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 36) / 4));
  }
  GLctx.uniformMatrix3fv(webglGetUniformLocation(location), !!transpose, view);
}

function _emscripten_glUniformMatrix3x2fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniformMatrix3x2fv(webglGetUniformLocation(location), !!transpose, (growMemViews(),
  HEAPF32), ((value) / 4), count * 6);
}

function _emscripten_glUniformMatrix3x4fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniformMatrix3x4fv(webglGetUniformLocation(location), !!transpose, (growMemViews(),
  HEAPF32), ((value) / 4), count * 12);
}

function _emscripten_glUniformMatrix4fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  if (count <= GL_POOL_TEMP_BUFFERS_SIZE / 16) {

    var view = miniTempWebGLFloatBuffers[16 * count];

    var heap = (growMemViews(), HEAPF32);
    value = ((value) / 4);
    count *= 16;
    for (var i = 0; i < count; i += 16) {
      var dst = value + i;
      view[i] = heap[dst];
      view[i + 1] = heap[dst + 1];
      view[i + 2] = heap[dst + 2];
      view[i + 3] = heap[dst + 3];
      view[i + 4] = heap[dst + 4];
      view[i + 5] = heap[dst + 5];
      view[i + 6] = heap[dst + 6];
      view[i + 7] = heap[dst + 7];
      view[i + 8] = heap[dst + 8];
      view[i + 9] = heap[dst + 9];
      view[i + 10] = heap[dst + 10];
      view[i + 11] = heap[dst + 11];
      view[i + 12] = heap[dst + 12];
      view[i + 13] = heap[dst + 13];
      view[i + 14] = heap[dst + 14];
      view[i + 15] = heap[dst + 15];
    }
  } else {
    var view = (growMemViews(), HEAPF32).subarray(((value) / 4), ((value + count * 64) / 4));
  }
  GLctx.uniformMatrix4fv(webglGetUniformLocation(location), !!transpose, view);
}

function _emscripten_glUniformMatrix4x2fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniformMatrix4x2fv(webglGetUniformLocation(location), !!transpose, (growMemViews(),
  HEAPF32), ((value) / 4), count * 8);
}

function _emscripten_glUniformMatrix4x3fv(location, count, transpose, value) {
  value = bigintToI53Checked(value);
  count && GLctx.uniformMatrix4x3fv(webglGetUniformLocation(location), !!transpose, (growMemViews(),
  HEAPF32), ((value) / 4), count * 12);
}

var _emscripten_glUnmapBuffer = target => {
  if (!emscriptenWebGLValidateMapBufferTarget(target)) {
    GL.recordError(GL_INVALID_ENUM);
    err("GL_INVALID_ENUM in glUnmapBuffer");
    return 0;
  }
  var buffer = emscriptenWebGLGetBufferBinding(target);
  var mapping = GL.mappedBuffers[buffer];
  if (!mapping || !mapping.mem) {
    GL.recordError(GL_INVALID_OPERATION);
    err("buffer was never mapped in glUnmapBuffer");
    return 0;
  }
  if (!(mapping.access & GL_MAP_FLUSH_EXPLICIT_BIT)) {
    webglBufferSubData(target, mapping.offset, mapping.length, mapping.mem);
  }
  _free(mapping.mem);
  mapping.mem = 0;
  return 1;
};

var _emscripten_glUseProgram = program => {
  program = GL.programs[program];
  GLctx.useProgram(program);


  GLctx.currentProgram = program;
};

var _emscripten_glValidateProgram = program => {
  GLctx.validateProgram(GL.programs[program]);
};

var _emscripten_glVertexAttrib1f = (x0, x1) => GLctx.vertexAttrib1f(x0, x1);

function _emscripten_glVertexAttrib1fv(index, v) {
  v = bigintToI53Checked(v);
  GLctx.vertexAttrib1f(index, (growMemViews(), HEAPF32)[v >> 2]);
}

var _emscripten_glVertexAttrib2f = (x0, x1, x2) => GLctx.vertexAttrib2f(x0, x1, x2);

function _emscripten_glVertexAttrib2fv(index, v) {
  v = bigintToI53Checked(v);
  GLctx.vertexAttrib2f(index, (growMemViews(), HEAPF32)[v >> 2], (growMemViews(),
  HEAPF32)[v + 4 >> 2]);
}

var _emscripten_glVertexAttrib3f = (x0, x1, x2, x3) => GLctx.vertexAttrib3f(x0, x1, x2, x3);

function _emscripten_glVertexAttrib3fv(index, v) {
  v = bigintToI53Checked(v);
  GLctx.vertexAttrib3f(index, (growMemViews(), HEAPF32)[v >> 2], (growMemViews(),
  HEAPF32)[v + 4 >> 2], (growMemViews(), HEAPF32)[v + 8 >> 2]);
}

var _emscripten_glVertexAttrib4f = (x0, x1, x2, x3, x4) => GLctx.vertexAttrib4f(x0, x1, x2, x3, x4);

function _emscripten_glVertexAttrib4fv(index, v) {
  v = bigintToI53Checked(v);
  GLctx.vertexAttrib4f(index, (growMemViews(), HEAPF32)[v >> 2], (growMemViews(),
  HEAPF32)[v + 4 >> 2], (growMemViews(), HEAPF32)[v + 8 >> 2], (growMemViews(), HEAPF32)[v + 12 >> 2]);
}

var _emscripten_glVertexAttribDivisor = (index, divisor) => {
  GLctx.vertexAttribDivisor(index, divisor);
};

var _emscripten_glVertexAttribI4i = (x0, x1, x2, x3, x4) => GLctx.vertexAttribI4i(x0, x1, x2, x3, x4);

function _emscripten_glVertexAttribI4iv(index, v) {
  v = bigintToI53Checked(v);
  GLctx.vertexAttribI4i(index, (growMemViews(), HEAP32)[v >> 2], (growMemViews(),
  HEAP32)[v + 4 >> 2], (growMemViews(), HEAP32)[v + 8 >> 2], (growMemViews(), HEAP32)[v + 12 >> 2]);
}

var _emscripten_glVertexAttribI4ui = (x0, x1, x2, x3, x4) => GLctx.vertexAttribI4ui(x0, x1, x2, x3, x4);

function _emscripten_glVertexAttribI4uiv(index, v) {
  v = bigintToI53Checked(v);
  GLctx.vertexAttribI4ui(index, (growMemViews(), HEAPU32)[v >> 2], (growMemViews(),
  HEAPU32)[v + 4 >> 2], (growMemViews(), HEAPU32)[v + 8 >> 2], (growMemViews(), HEAPU32)[v + 12 >> 2]);
}

function _emscripten_glVertexAttribIPointer(index, size, type, stride, ptr) {
  ptr = bigintToI53Checked(ptr);
  var cb = GL.currentContext.clientBuffers[index];
  if (!GLctx.currentArrayBufferBinding) {
    cb.size = size;
    cb.type = type;
    cb.normalized = false;
    cb.stride = stride;
    cb.ptr = ptr;
    cb.clientside = true;
    cb.vertexAttribPointerAdaptor =   function(index, size, type, normalized, stride, ptr) {
      this.vertexAttribIPointer(index, size, type, stride, ptr);
    };
    return;
  }
  cb.clientside = false;
  GLctx.vertexAttribIPointer(index, size, type, stride, ptr);
}

function _emscripten_glVertexAttribPointer(index, size, type, normalized, stride, ptr) {
  ptr = bigintToI53Checked(ptr);
  var cb = GL.currentContext.clientBuffers[index];
  if (!GLctx.currentArrayBufferBinding) {
    cb.size = size;
    cb.type = type;
    cb.normalized = normalized;
    cb.stride = stride;
    cb.ptr = ptr;
    cb.clientside = true;
    cb.vertexAttribPointerAdaptor =   function(index, size, type, normalized, stride, ptr) {
      this.vertexAttribPointer(index, size, type, normalized, stride, ptr);
    };
    return;
  }
  cb.clientside = false;
  GLctx.vertexAttribPointer(index, size, type, !!normalized, stride, ptr);
}

var _emscripten_glViewport = (x0, x1, x2, x3) => GLctx.viewport(x0, x1, x2, x3);

function _emscripten_glWaitSync(sync, flags, timeout) {
  sync = bigintToI53Checked(sync);

  timeout = Number(timeout);
  GLctx.waitSync(GL.syncs[sync], flags, timeout);
}

function _emscripten_out(str) {
  str = bigintToI53Checked(str);
  return out(UTF8ToString(str));
}

var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;

var growMemory = size => {
  var oldHeapSize = wasmMemory.buffer.byteLength;
  var pages = ((size - oldHeapSize + 65535) / 65536) | 0;
  try {

    wasmMemory.grow(BigInt(pages));

    updateMemoryViews();
    return 1;
  } catch (e) {}
};

function _emscripten_resize_heap(requestedSize) {
  requestedSize = bigintToI53Checked(requestedSize);
  var oldSize = (growMemViews(), HEAPU8).length;


  if (requestedSize <= oldSize) {
    return false;
  }


















  var maxHeapSize = getHeapMax();
  if (requestedSize > maxHeapSize) {
    return false;
  }



  for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
    var overGrownHeapSize = oldSize * (1 + .2 / cutDown);


    overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
    var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
    var replacement = growMemory(newSize);
    if (replacement) {
      return true;
    }
  }
  return false;
}

const EMSCRIPTEN_RESULT_DEFERRED = 1;

const GL_VIEWPORT = 2978;

var setOffscreenCanvasSizeOnTargetThread = (targetThread, targetCanvas, width, height) => {
  targetCanvas = targetCanvas ? UTF8ToString(targetCanvas) : "";
  var targetCanvasPtr = targetCanvas ? stringToNewUTF8(targetCanvas) : 0;
  __emscripten_set_offscreencanvas_size_on_thread(targetThread, targetCanvasPtr, width, height);
};

var setCanvasElementSizeCallingThread = (target, width, height) => {
  var canvas = findCanvasEventTarget(target);
  if (!canvas) return EMSCRIPTEN_RESULT_UNKNOWN_TARGET;
  if (canvas.canvasSharedPtr) {






    (growMemViews(), HEAP32)[((canvas.canvasSharedPtr) / 4)] = width;
    (growMemViews(), HEAP32)[(((canvas.canvasSharedPtr) + (4)) / 4)] = height;
  }
  if (canvas.offscreenCanvas || !canvas.controlTransferredOffscreen) {
    if (canvas.offscreenCanvas) canvas = canvas.offscreenCanvas;
    var autoResizeViewport = false;
    if (canvas.GLctxObject?.GLctx) {
      var prevViewport = canvas.GLctxObject.GLctx.getParameter(GL_VIEWPORT);

      autoResizeViewport = (!prevViewport[0] && !prevViewport[1] && prevViewport[2] === canvas.width && prevViewport[3] === canvas.height);
    }
    canvas.width = width;
    canvas.height = height;
    if (autoResizeViewport) {


      canvas.GLctxObject.GLctx.viewport(0, 0, width, height);
    }
  } else if (canvas.canvasSharedPtr) {
    var targetThread = Number((growMemViews(), HEAPU64)[(((canvas.canvasSharedPtr) + (8)) / 8)]);
    setOffscreenCanvasSizeOnTargetThread(targetThread, target, width, height);
    return EMSCRIPTEN_RESULT_DEFERRED;
  } else {
    return EMSCRIPTEN_RESULT_UNKNOWN_TARGET;
  }
  if (canvas.GLctxObject) GL.resizeOffscreenFramebuffer(canvas.GLctxObject);
  return EMSCRIPTEN_RESULT_SUCCESS;
};

function setCanvasElementSizeMainThread(target, width, height) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(24, 0, 1, target, width, height);
  return setCanvasElementSizeCallingThread(target, width, height);
}

function _emscripten_set_canvas_element_size(target, width, height) {
  target = bigintToI53Checked(target);
  var canvas = findCanvasEventTarget(target);
  if (canvas) {
    return setCanvasElementSizeCallingThread(target, width, height);
  }
  return setCanvasElementSizeMainThread(target, width, height);
}

const EM_TIMING_RAF = 1;

const EM_TIMING_SETTIMEOUT = 0;

var runtimeKeepalivePop = () => {
  runtimeKeepaliveCounter -= 1;
};

var _emscripten_set_main_loop_timing = (mode, value) => {
  MainLoop.timingMode = mode;
  MainLoop.timingValue = value;
  if (!MainLoop.func) {
    return 1;
  }


  if (!MainLoop.scheduler) {
    runtimeKeepalivePush();
  }
  if (mode == EM_TIMING_SETTIMEOUT) {
    MainLoop.scheduler = function MainLoop_scheduler_setTimeout() {
      var timeUntilNextTick = Math.max(0, MainLoop.tickStartTime + value - _emscripten_get_now()) | 0;
      setTimeout(MainLoop.runner, timeUntilNextTick);
    };
  } else if (mode == EM_TIMING_RAF) {
    MainLoop.scheduler = function MainLoop_scheduler_rAF() {
      MainLoop.requestAnimationFrame(MainLoop.runner);
    };
  } else {
    if (!MainLoop.setImmediate) {
      if (globalThis.scheduler) {

        MainLoop.setImmediate = scheduler.postTask.bind(scheduler);
      } else if (globalThis.setImmediate) {
        MainLoop.setImmediate = setImmediate;
      } else {

        var setImmediates = [];
        var emscriptenMainLoopMessageId = "setimmediate";
          var MainLoop_setImmediate_messageHandler = event => {
          if (event.data === emscriptenMainLoopMessageId) {
            event.stopPropagation();
            setImmediates.shift()();
          }
        };
        addEventListener("message", MainLoop_setImmediate_messageHandler, true);
        MainLoop.setImmediate =   (func => {
          setImmediates.push(func);
          if (ENVIRONMENT_IS_WORKER) {


            postMessage(emscriptenMainLoopMessageId);
          } else {
            postMessage(emscriptenMainLoopMessageId, "*");
          }
        });
      }
    }
    MainLoop.scheduler = function MainLoop_scheduler_setImmediate() {
      MainLoop.setImmediate(MainLoop.runner);
    };
  }
  return 0;
};

var MainLoop = {
  func: null,
  scheduler: null,
  currentlyRunningMainloop: 0,
  arg: 0,
  timingMode: 0,
  timingValue: 0,
  currentFrameNumber: 0,
  queue: [],
  preMainLoop: [],
  postMainLoop: [],
  pause() {
    if (MainLoop.scheduler) {
      MainLoop.scheduler = null;

      MainLoop.currentlyRunningMainloop++;
      runtimeKeepalivePop();
    }
  },
  resume() {
    MainLoop.currentlyRunningMainloop++;
    var timingMode = MainLoop.timingMode;
    var timingValue = MainLoop.timingValue;
    var func = MainLoop.func;
    MainLoop.func = null;

    setMainLoop(func, 0, false, MainLoop.arg, true);
    _emscripten_set_main_loop_timing(timingMode, timingValue);
    MainLoop.scheduler();
  },
  updateStatus() {
    if (Module["setStatus"]) {
      var message = Module["statusMessage"] || "Please wait...";
      var remaining = MainLoop.remainingBlockers ?? 0;
      var expected = MainLoop.expectedBlockers ?? 0;
      if (remaining) {
        if (remaining < expected) {
          Module["setStatus"](`${message} (${expected - remaining}/${expected})`);
        } else {
          Module["setStatus"](message);
        }
      } else {
        Module["setStatus"]("");
      }
    }
  },
  init() {},
  runIter(func) {
    if (ABORT) return;
    for (var pre of MainLoop.preMainLoop) {
      if (pre() === false) {
        return;
      }
    }
    callUserCallback(func);
    for (var post of MainLoop.postMainLoop) {
      post();
    }
  },
  nextRAF: 0,
  fakeRequestAnimationFrame(func) {

    var now = Date.now();
    if (!MainLoop.nextRAF) {
      MainLoop.nextRAF = now + 1e3 / 60;
    } else {
      while (now + 2 >= MainLoop.nextRAF) {

        MainLoop.nextRAF += 1e3 / 60;
      }
    }
    var delay = Math.max(MainLoop.nextRAF - now, 0);
    setTimeout(func, delay);
  },
  requestAnimationFrame(func) {
    if (globalThis.requestAnimationFrame) {
      requestAnimationFrame(func);
    } else {
      MainLoop.fakeRequestAnimationFrame(func);
    }
  }
};




 var setMainLoop = (iterFunc, fps, simulateInfiniteLoop, arg, noSetTiming) => {
  MainLoop.func = iterFunc;
  MainLoop.arg = arg;
  var thisMainLoopId = MainLoop.currentlyRunningMainloop;
  function checkIsRunning() {
    if (thisMainLoopId < MainLoop.currentlyRunningMainloop) {
      maybeExit();
      return false;
    }
    return true;
  }



  MainLoop.runner = function MainLoop_runner() {
    if (ABORT) return;
    if (MainLoop.queue.length > 0) {
      var start = Date.now();
      var blocker = MainLoop.queue.shift();
      blocker.func(blocker.arg);
      if (MainLoop.remainingBlockers) {
        var remaining = MainLoop.remainingBlockers;
        var next = remaining % 1 == 0 ? remaining - 1 : Math.floor(remaining);
        if (blocker.counted) {
          MainLoop.remainingBlockers = next;
        } else {

          next = next + .5;

          MainLoop.remainingBlockers = (8 * remaining + next) / 9;
        }
      }
      MainLoop.updateStatus();

      if (!checkIsRunning()) return;
      setTimeout(MainLoop.runner, 0);
      return;
    }

    if (!checkIsRunning()) return;

    MainLoop.currentFrameNumber = MainLoop.currentFrameNumber + 1 | 0;
    if (MainLoop.timingMode == EM_TIMING_RAF && MainLoop.timingValue > 1 && MainLoop.currentFrameNumber % MainLoop.timingValue != 0) {

      MainLoop.scheduler();
      return;
    } else if (MainLoop.timingMode == EM_TIMING_SETTIMEOUT) {
      MainLoop.tickStartTime = _emscripten_get_now();
    }
    MainLoop.runIter(iterFunc);

    if (!checkIsRunning()) return;
    MainLoop.scheduler();
  };
  if (!noSetTiming) {
    if (fps > 0) {
      _emscripten_set_main_loop_timing(EM_TIMING_SETTIMEOUT, 1e3 / fps);
    } else {

      _emscripten_set_main_loop_timing(EM_TIMING_RAF, 1);
    }
    MainLoop.scheduler();
  }
  if (simulateInfiniteLoop) {
    throw "unwind";
  }
};

function _emscripten_set_main_loop(func, fps, simulateInfiniteLoop) {
  func = bigintToI53Checked(func);
  var iterFunc = getWasmTableEntry(func);
  setMainLoop(iterFunc, fps, simulateInfiniteLoop);
}

var _emscripten_unwind_to_js_event_loop = () => {
  throw "unwind";
};

var ENV = {};

var getExecutableName = () => thisProgram;

var getEnvStrings = () => {
  if (!getEnvStrings.strings) {

    var lang = (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8";
    var env = {
      "USER": "web_user",
      "LOGNAME": "web_user",
      "PATH": "/",
      "PWD": "/",
      "HOME": "/home/web_user",
      "LANG": lang,
      "_": getExecutableName()
    };

    for (var x in ENV) {



      if (ENV[x] === undefined) delete env[x]; else env[x] = ENV[x];
    }
    var strings = [];
    for (var x in env) {
      strings.push(`${x}=${env[x]}`);
    }
    getEnvStrings.strings = strings;
  }
  return getEnvStrings.strings;
};

function _environ_get(__environ, environ_buf) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(25, 0, 1, __environ, environ_buf);
  __environ = bigintToI53Checked(__environ);
  environ_buf = bigintToI53Checked(environ_buf);
  var bufSize = 0;
  var envp = 0;
  for (var string of getEnvStrings()) {
    var ptr = environ_buf + bufSize;
    (growMemViews(), HEAPU64)[(((__environ) + (envp)) / 8)] = BigInt(ptr);
    bufSize += stringToUTF8(string, ptr, Infinity) + 1;
    envp += 8;
  }
  return 0;
}

function _environ_sizes_get(penviron_count, penviron_buf_size) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(26, 0, 1, penviron_count, penviron_buf_size);
  penviron_count = bigintToI53Checked(penviron_count);
  penviron_buf_size = bigintToI53Checked(penviron_buf_size);
  var strings = getEnvStrings();
  (growMemViews(), HEAPU64)[((penviron_count) / 8)] = BigInt(strings.length);
  var bufSize = 0;
  for (var string of strings) {
    bufSize += lengthBytesUTF8(string) + 1;
  }
  (growMemViews(), HEAPU64)[((penviron_buf_size) / 8)] = BigInt(bufSize);
  return 0;
}

function _fd_close(fd) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(27, 0, 1, fd);
  try {
    var stream = SYSCALLS.getStreamFromFD(fd);
    FS.close(stream);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

const __WASI_FILETYPE_CHARACTER_DEVICE = 2;

const __WASI_FILETYPE_DIRECTORY = 3;

const __WASI_FILETYPE_REGULAR_FILE = 4;

const __WASI_FILETYPE_SYMBOLIC_LINK = 7;

function _fd_fdstat_get(fd, pbuf) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(28, 0, 1, fd, pbuf);
  pbuf = bigintToI53Checked(pbuf);
  try {
    var rightsBase = 0;
    var rightsInheriting = 0;
    var flags = 0;
    {
      var stream = SYSCALLS.getStreamFromFD(fd);


      var type = stream.tty ? __WASI_FILETYPE_CHARACTER_DEVICE : FS.isDir(stream.mode) ? __WASI_FILETYPE_DIRECTORY : FS.isLink(stream.mode) ? __WASI_FILETYPE_SYMBOLIC_LINK : __WASI_FILETYPE_REGULAR_FILE;
    }
    (growMemViews(), HEAP8)[pbuf] = type;
    (growMemViews(), HEAP16)[(((pbuf) + (2)) / 2)] = flags;
    (growMemViews(), HEAP64)[(((pbuf) + (8)) / 8)] = BigInt(rightsBase);
    (growMemViews(), HEAP64)[(((pbuf) + (16)) / 8)] = BigInt(rightsInheriting);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

const EWOULDBLOCK = 6;

  var doReadv = (stream, iov, iovcnt, offset) => {
  var ret = 0;
  for (var i = 0; i < iovcnt; i++) {
    var ptr = Number((growMemViews(), HEAPU64)[((iov) / 8)]);
    var len = Number((growMemViews(), HEAPU64)[(((iov) + (8)) / 8)]);
    iov += 16;
    try {
      var curr = FS.read(stream, (growMemViews(), HEAP8), ptr, len, offset);
    } catch (e) {



      if (ret > 0 && e instanceof FS.ErrnoError && (e.errno == EAGAIN || e.errno == EWOULDBLOCK)) {
        break;
      }
      throw e;
    }
    if (curr < 0) return -1;
    ret += curr;
    if (curr < len) break;

    if (typeof offset !== "undefined") {
      offset += curr;
    }
  }
  return ret;
};

function _fd_pread(fd, iov, iovcnt, offset, pnum) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(29, 0, 1, fd, iov, iovcnt, offset, pnum);
  iov = bigintToI53Checked(iov);
  iovcnt = bigintToI53Checked(iovcnt);
  offset = bigintToI53Checked(offset);
  pnum = bigintToI53Checked(pnum);
  try {
    if (isNaN(offset)) return EFBIG;
    var stream = SYSCALLS.getStreamFromFD(fd);
    var num = doReadv(stream, iov, iovcnt, offset);
    (growMemViews(), HEAPU64)[((pnum) / 8)] = BigInt(num);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

  var doWritev = (stream, iov, iovcnt, offset) => {




  if (iovcnt == 1) {

    return FS.write(stream, (growMemViews(), HEAP8), Number((growMemViews(), HEAPU64)[((iov) / 8)]), Number((growMemViews(),
    HEAPU64)[(((iov) + (8)) / 8)]), offset);
  }
  var total = 0;
  for (var i = 0, p = iov; i < iovcnt; i++, p += 16) {
    total += Number((growMemViews(), HEAPU64)[(((p) + (8)) / 8)]);
  }
  var view = new Uint8Array(total);
  var voff = 0;
  for (var i = 0; i < iovcnt; i++, iov += 16) {
    var ptr = Number((growMemViews(), HEAPU64)[((iov) / 8)]);
    var len = Number((growMemViews(), HEAPU64)[(((iov) + (8)) / 8)]);
    view.set((growMemViews(), HEAPU8).subarray(ptr, ptr + len), voff);
    voff += len;
  }
  return FS.write(stream, view, 0, total, offset);
};

function _fd_pwrite(fd, iov, iovcnt, offset, pnum) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(30, 0, 1, fd, iov, iovcnt, offset, pnum);
  iov = bigintToI53Checked(iov);
  iovcnt = bigintToI53Checked(iovcnt);
  offset = bigintToI53Checked(offset);
  pnum = bigintToI53Checked(pnum);
  try {
    if (isNaN(offset)) return EFBIG;
    var stream = SYSCALLS.getStreamFromFD(fd);
    var num = doWritev(stream, iov, iovcnt, offset);
    (growMemViews(), HEAPU64)[((pnum) / 8)] = BigInt(num);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

function _fd_read(fd, iov, iovcnt, pnum) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(31, 0, 1, fd, iov, iovcnt, pnum);
  iov = bigintToI53Checked(iov);
  iovcnt = bigintToI53Checked(iovcnt);
  pnum = bigintToI53Checked(pnum);
  try {
    var stream = SYSCALLS.getStreamFromFD(fd);
    var num = doReadv(stream, iov, iovcnt);
    (growMemViews(), HEAPU64)[((pnum) / 8)] = BigInt(num);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

function _fd_seek(fd, offset, whence, newOffset) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(32, 0, 1, fd, offset, whence, newOffset);
  offset = bigintToI53Checked(offset);
  newOffset = bigintToI53Checked(newOffset);
  try {
    if (isNaN(offset)) return EFBIG;
    var stream = SYSCALLS.getStreamFromFD(fd);
    FS.llseek(stream, offset, whence);
    (growMemViews(), HEAP64)[((newOffset) / 8)] = BigInt(stream.position);
    if (stream.getdents && !offset && whence === SEEK_SET) stream.getdents = null;

    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

function _fd_write(fd, iov, iovcnt, pnum) {
  if (ENVIRONMENT_IS_PTHREAD) return proxyToMainThread(33, 0, 1, fd, iov, iovcnt, pnum);
  iov = bigintToI53Checked(iov);
  iovcnt = bigintToI53Checked(iovcnt);
  pnum = bigintToI53Checked(pnum);
  try {
    var stream = SYSCALLS.getStreamFromFD(fd);
    var num = doWritev(stream, iov, iovcnt);
    (growMemViews(), HEAPU64)[((pnum) / 8)] = BigInt(num);
    return 0;
  } catch (e) {
    if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
    return e.errno;
  }
}

function _emscripten_glGetBufferSubData(target, offset, size, data) {
  offset = bigintToI53Checked(offset);
  size = bigintToI53Checked(size);
  data = bigintToI53Checked(data);
  if (!data) {


    GL.recordError(GL_INVALID_VALUE);
    return;
  }
  size && GLctx.getBufferSubData(target, offset, (growMemViews(), HEAPU8).subarray(data, data + size));
}

function _random_get(buffer, size) {
  buffer = bigintToI53Checked(buffer);
  size = bigintToI53Checked(size);
  return randomFill((growMemViews(), HEAPU8).subarray(buffer, buffer + size));
}

var getCFunc = ident => {
  var func = Module["_" + ident];

  return func;
};

var stringToUTF8OnStack = str => {
  var size = lengthBytesUTF8(str) + 1;
  var ret = stackAlloc(size);
  stringToUTF8(str, ret, size);
  return ret;
};

var writeArrayToMemory = (array, buffer) => {
  (growMemViews(), HEAP8).set(array, buffer);
};






 var ccall = (ident, returnType, argTypes, args, opts) => {

  var toC = {
    "pointer": p => BigInt(p),
    "string": str => {
      var ret = 0;
      if (str !== null && str !== undefined && str !== 0) {

        ret = stringToUTF8OnStack(str);
      }
      return BigInt(ret);
    },
    "array": arr => {
      var ret = stackAlloc(arr.length);
      writeArrayToMemory(arr, ret);
      return BigInt(ret);
    }
  };
  function convertReturnValue(ret) {
    if (returnType === "string") {
      return UTF8ToString(Number(ret));
    }
    if (returnType === "pointer") return Number(ret);
    if (returnType === "boolean") return Boolean(ret);
    return ret;
  }
  var func = getCFunc(ident);
  var cArgs = [];
  var stack = 0;
  if (args) {
    for (var i = 0; i < args.length; i++) {
      var converter = toC[argTypes[i]];
      if (converter) {
        if (!stack) stack = stackSave();
        cArgs[i] = converter(args[i]);
      } else {
        cArgs[i] = args[i];
      }
    }
  }
  var ret = func(...cArgs);
  function onDone(ret) {
    if (stack) stackRestore(stack);
    return convertReturnValue(ret);
  }
  ret = onDone(ret);
  return ret;
};





 var cwrap = (ident, returnType, argTypes, opts) => {


  var numericArgs = !argTypes || argTypes.every(type => type === "number" || type === "boolean");
  var numericRet = returnType !== "string";
  if (numericRet && numericArgs && !opts) {
    return getCFunc(ident);
  }
  return (...args) => ccall(ident, returnType, argTypes, args, opts);
};

var FS_createPath = (...args) => FS.createPath(...args);

var FS_unlink = (...args) => FS.unlink(...args);

var FS_createLazyFile = (...args) => FS.createLazyFile(...args);

var FS_createDevice = (...args) => FS.createDevice(...args);

var _exit = exitJS;

var _glDrawElements = _emscripten_glDrawElements;

var _emscripten_glGetVertexAttribIuiv = _emscripten_glGetVertexAttribIiv;

var _emscripten_runtime_keepalive_push = runtimeKeepalivePush;

var _glGetBufferSubData = _emscripten_glGetBufferSubData;

PThread.init();



registerPreMainLoop(() => GL.newRenderingFrameStarted());

FS.createPreloadedFile = FS_createPreloadedFile;

FS.preloadFile = FS_preloadFile;

if (!ENVIRONMENT_IS_PTHREAD) {
  FS.staticInit();
}

registerPreMainLoop(() => {


  if (GL.currentContext && !GL.currentContextIsProxied && !GL.currentContext.attributes.explicitSwapControl && GL.currentContext.GLctx.commit) {
    GL.currentContext.GLctx.commit();
  }
});

for (let i = 0; i < 32; ++i) tempFixedLengthArray.push(new Array(i));

var miniTempWebGLFloatBuffersStorage = new Float32Array(GL_POOL_TEMP_BUFFERS_SIZE);


for (let i = 0; i <= GL_POOL_TEMP_BUFFERS_SIZE; ++i) {
  miniTempWebGLFloatBuffers[i] = miniTempWebGLFloatBuffersStorage.subarray(0, i);
}

var miniTempWebGLIntBuffersStorage = new Int32Array(GL_POOL_TEMP_BUFFERS_SIZE);


for (let i = 0; i <= GL_POOL_TEMP_BUFFERS_SIZE; ++i) {
  miniTempWebGLIntBuffers[i] = miniTempWebGLIntBuffersStorage.subarray(0, i);
}

Module["requestAnimationFrame"] = MainLoop.requestAnimationFrame;

Module["pauseMainLoop"] = MainLoop.pause;

Module["resumeMainLoop"] = MainLoop.resume;

MainLoop.init();





{


  initMemory();

  if (Module["noExitRuntime"]) noExitRuntime = Module["noExitRuntime"];
  if (Module["print"]) out = Module["print"];
  if (Module["printErr"]) err = Module["printErr"];

  if (Module["arguments"]) programArgs = Module["arguments"];
  if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
  var preInit = Module["preInit"];
  if (preInit) {
    if (typeof preInit === "function") Module["preInit"] = preInit = [ preInit ];


    while (preInit.length > 0) {
      preInit.shift()();
    }
  }
}


Module["addRunDependency"] = addRunDependency;

Module["removeRunDependency"] = removeRunDependency;

Module["ccall"] = ccall;

Module["cwrap"] = cwrap;

Module["FS_preloadFile"] = FS_preloadFile;

Module["FS_unlink"] = FS_unlink;

Module["FS_createPath"] = FS_createPath;

Module["FS_createDevice"] = FS_createDevice;

Module["FS"] = FS;

Module["FS_createDataFile"] = FS_createDataFile;

Module["FS_createLazyFile"] = FS_createLazyFile;









var proxiedFunctionTable = [ exitOnMainThread, _proc_exit, pthreadCreateProxied, ___syscall_chdir, ___syscall_dup, ___syscall_dup3, ___syscall_faccessat, ___syscall_fcntl64, ___syscall_fstat64, ___syscall_ftruncate64, ___syscall_getcwd, ___syscall_getdents64, ___syscall_ioctl, ___syscall_lstat64, ___syscall_mkdirat, ___syscall_newfstatat, ___syscall_openat, ___syscall_readlinkat, ___syscall_renameat, ___syscall_rmdir, ___syscall_stat64, ___syscall_unlinkat, __emscripten_webgl_create_context_proxied, getCanvasSizeMainThread, setCanvasElementSizeMainThread, _environ_get, _environ_sizes_get, _fd_close, _fd_fdstat_get, _fd_pread, _fd_pwrite, _fd_read, _fd_seek, _fd_write ];

var ASM_CONSTS = {
  141030952: ($0, $1, $2) => {
    if (typeof arecompViewFilterDone === "function") arecompViewFilterDone($0, $1, $2);
  },
  141031040: function() {
    try {
      FS.mkdir("/persist");
    } catch (e) {}
    FS.mount(IDBFS, {}, "/persist");
    var loaded = false;
    var busy = false;
    var again = false;
    var soonT = 0;
    var push = function() {
      if (!loaded) return;
      if (busy) {
        again = true;
        return;
      }
      busy = true;
      again = false;
      FS.syncfs(false, function(err) {
        busy = false;
        if (err) console.error("[persist] save to IndexedDB failed", err);
        if (again) push();
      });
    };
    var dirty = {};
    var flushT = 0;
    var flush = function() {
      flushT = 0;
      var paths = Object.keys(dirty);
      dirty = {};
      if (!paths.length) return;
      IDBFS.getDB("/persist", function(err, db) {
        if (err) {
          console.error("[persist] write-through: no database", err);
          push();
          return;
        }
        var tx;
        try {
          tx = db.transaction([ "FILE_DATA" ], "readwrite");
        } catch (e) {
          console.error("[persist] write-through", e);
          push();
          return;
        }
        var store = tx.objectStore("FILE_DATA");
        tx.onerror = function(e) {
          console.error("[persist] write-through failed", e.target.error);
          e.preventDefault();
          push();
        };
        paths.forEach(function(p) {
          IDBFS.loadLocalEntry(p, function(e2, entry) {
            if (e2) store.delete(p); else store.put(entry, p);
          });
        });
      });
    };
    var soon = function(p) {
      if (typeof p !== "string" || p.indexOf("/persist/") !== 0 || p.indexOf("/persist/cache/") === 0 || isUnityTelemetryPath(p)) return;
      if (busy) again = true;
      dirty[p] = 1;
      if (!flushT) flushT = setTimeout(flush, 20);
    };
    var hookFS = function() {
      var oClose = FS.close;
      var oRename = FS.rename;
      var oUnlink = FS.unlink;
      var oMkdir = FS.mkdir;
      FS.close = function(stream) {
        var p = stream && stream.path;
        var wrote = stream && (stream.flags & 3);
        var r = oClose.apply(this, arguments);
        if (wrote) soon(p);
        return r;
      };
      FS.rename = function(a, b) {
        var r = oRename.apply(this, arguments);
        soon(a);
        soon(b);
        return r;
      };
      FS.unlink = function(p) {
        var r = oUnlink.apply(this, arguments);
        soon(p);
        return r;
      };
      FS.mkdir = function(p) {
        var r = oMkdir.apply(this, arguments);
        soon(p);
        return r;
      };
    };
    var start = function() {
      try {
        FS.mkdir("/persist/files");
      } catch (e) {}
      try {
        FS.mkdir("/persist/cache");
      } catch (e) {}
      try {
        if (FS.stat("/persist/cache/download.zip").size === 0) {
          FS.unlink("/persist/cache/download.zip");
          console.warn("[download] removed stale 0-byte download.zip");
        }
      } catch (e) {}
      hookFS();
      try {
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist().then(function(ok) {
          console.log("[persist] persistent storage " + (ok ? "granted" : "not granted (browser may evict under pressure)"));
        });
      } catch (e) {}
      if (Module.arecompBeforeStart) try {
        Module.arecompBeforeStart();
      } catch (e) {
        console.error(e);
      }
      ccall("arecomp_start", "void", [], []);
      setInterval(push, 3e4);
      window.addEventListener("pagehide", push);
      document.addEventListener("visibilitychange", function() {
        if (document.hidden) push();
      });
    };
    var load = function(tries) {
      FS.syncfs(true, function(err) {
        if (err && tries > 0) {
          console.warn("[persist] load from IndexedDB failed, retrying", err);
          setTimeout(function() {
            load(tries - 1);
          }, 1e3);
          return;
        }
        if (err) console.error("[persist] could not load saves from IndexedDB; saving is disabled this session so nothing is overwritten", err);
        loaded = !err || err.name === "NotReadableError";
        if (err && loaded) console.warn("[persist] stored saves were lost by the browser; starting fresh");
        start();
      });
    };
    if (/[?&]reset=1(&|$)/.test(location.search)) {
      try {
        var u = new URL(location.href);
        u.searchParams.delete("reset");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      } catch (e) {}
      var req = indexedDB.deleteDatabase("/persist");
      req.onsuccess = function() {
        console.warn("[persist] ?reset=1: saved data deleted; starting fresh");
        load(5);
      };
      req.onerror = function() {
        console.error("[persist] ?reset=1: could not delete the saved data", req.error);
        load(5);
      };
      req.onblocked = function() {
        console.warn("[persist] ?reset=1: waiting for other tabs of this game to close");
      };
    } else {
      load(5);
    }
  },
  141034962: () => {
    try {
      localStorage.removeItem("arecomp_language");
    } catch (e) {}
    try {
      localStorage.setItem("arecomp_lang_fixed", "1");
    } catch (e) {}
    try {
      var u = new URL(location.href);
      if (u.searchParams.has("lang")) {
        u.searchParams.delete("lang");
        history.replaceState(null, "", u.toString());
      }
    } catch (e) {}
  },
  141035268: () => {
    setTimeout(function() {
      var go = function() {
        try {
          location.reload();
        } catch (e) {}
      };
      try {
        FS.syncfs(false, go);
      } catch (e) {
        go();
      }
    }, 900);
  },
  141035422: () => {
    try {
      var q = /[?&]lang=([a-zA-Z-]+)/.exec(location.search);
      if (q && q[1]) {
        var c = q[1].toLowerCase().slice(0, 2);
        if (c === "en") return 3;
        if (c === "th") return 9;
        if (c === "ja") return 1;
        if (c === "ko") return 2;
        console.warn("[pref] ?lang=" + c + " is not a language this build knows (en, th, ja, ko); ignored");
      }
    } catch (e) {}
    try {
      var s = localStorage.getItem("arecomp_language");
      if (s) return parseInt(s, 10) || 0;
    } catch (e) {}
    return 0;
  },
  141035883: () => {
    try {
      if (localStorage.getItem("arecomp_lang_fixed")) return 0;
      localStorage.setItem("arecomp_lang_fixed", "1");
      return 1;
    } catch (e) {
      return 0;
    }
  },
  141036036: ($0, $1, $2, $3, $4, $5) => {
    var s = function(p) {
      return p ? UTF8ToString(p) : null;
    };
    try {
      if ($0) {
        if (typeof arecompShowAlert === "function") arecompShowAlert($1, s($2), [ s($3), s($4), s($5) ]);
      } else if (typeof arecompHideAlert === "function") arecompHideAlert($1);
    } catch (e) {}
    _free($2);
    if ($3) _free($3);
    if ($4) _free($4);
    if ($5) _free($5);
  },
  141036369: ($0, $1, $2, $3) => {
    if ((growMemViews(), HEAP32).buffer !== wasmMemory.buffer) updateMemoryViews();
    var op = UTF8ToString($0);
    var s = $3 ? UTF8ToString($3) : null;
    var n = Array.from((growMemViews(), HEAP32).subarray($2 >> 2, ($2 >> 2) + 8));
    _free($0);
    _free($2);
    if ($3) _free($3);
    if (typeof arecompView === "function") arecompView(op, $1, n, s);
  },
  141036668: ($0, $1, $2, $3, $4, $5, $6) => {
    if (typeof arecompHttp === "function") arecompHttp($0, $1, $2, $3, $4, $5, $6);
  }
};

function osl_js_feed(id, ptr, frames, ch, rate, bits, isf) {
  try {
    return (typeof arecompAudio !== "undefined") ? arecompAudio.feed(id, ptr, frames, ch, rate, bits, isf) : -1;
  } catch (e) {
    console.error("arecompAudio.feed: " + e);
    return -1;
  }
}

function osl_js_played(id) {
  try {
    return (typeof arecompAudio !== "undefined") ? arecompAudio.played(id) : 0;
  } catch (e) {
    return 0;
  }
}

function osl_js_state(id, playing, gain, seekMs, seekSeq) {
  try {
    if (typeof arecompAudio !== "undefined") arecompAudio.state(id, playing, gain, seekMs, seekSeq);
  } catch (e) {}
}

function arecomp_text_setup() {
  if (Module.__arecompTextLayout) return;
  if (typeof OffscreenCanvas === "undefined") return;
  var cv = new OffscreenCanvas(8, 8), ctx = cv.getContext("2d");
  Module.__arecompTextCtx = function(px, bold, italic) {
    ctx.font = (italic ? "italic " : "") + (bold ? "bold " : "") + px + "px sans-serif";
    return ctx;
  };
  Module.__arecompTextLayout = function(text, px, bold, italic, wrapw) {
    var c = Module.__arecompTextCtx(px, bold, italic);
    var m = c.measureText("Mg");
    var asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
    if (!asc) asc = (m.actualBoundingBoxAscent || px * .8);
    if (!desc) desc = (m.actualBoundingBoxDescent || px * .2);
    var lineH = Math.max(1, Math.ceil(asc + desc));
    function widthOf(s) {
      return c.measureText(s).width;
    }
    var paras = String(text).split(String.fromCharCode(13)).join("").split(String.fromCharCode(10)), widest = 0;
    for (var pi = 0; pi < paras.length; pi++) widest = Math.max(widest, widthOf(paras[pi]));
    var layoutW = (isFinite(wrapw) && wrapw > 0) ? Math.trunc(wrapw + 1) : Math.trunc(widest + 1);
    var W = layoutW + 4;
    function wrap(s) {
      var out = [], words = s.split(" "), cur = "";
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        if (cur !== "") {
          if (widthOf(cur + " " + w) <= W) {
            cur += " " + w;
            continue;
          }
          out.push(cur);
          cur = "";
        }
        while (w.length > 1 && widthOf(w) > W) {
          var cut = w.length - 1;
          while (cut > 1 && widthOf(w.slice(0, cut)) > W) cut--;
          out.push(w.slice(0, cut));
          w = w.slice(cut);
        }
        cur = w;
      }
      out.push(cur);
      return out;
    }
    var lines = [];
    for (var pi2 = 0; pi2 < paras.length; pi2++) lines = lines.concat(wrap(paras[pi2]));
    return {
      lines,
      w: Math.max(1, W),
      h: Math.max(1, lines.length * lineH),
      asc,
      lineH
    };
  };
}

function arecomp_text_measure(utf8, px, bold, italic, wrapw, dims) {
  if (!Module.__arecompTextLayout) return 0;
  var L = Module.__arecompTextLayout(UTF8ToString(utf8), px, bold, italic, wrapw);
  (growMemViews(), HEAP32)[dims >> 2] = L.w;
  (growMemViews(), HEAP32)[(dims >> 2) + 1] = L.h;
  return 1;
}

function arecomp_text_metrics(px, bold, italic, out) {
  if (!Module.__arecompTextCtx) return 0;
  var m = Module.__arecompTextCtx(px, bold, italic).measureText("Mg");
  var asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
  if (!asc) asc = (m.actualBoundingBoxAscent || px * .8);
  if (!desc) desc = (m.actualBoundingBoxDescent || px * .2);
  (growMemViews(), HEAPF64)[out >> 3] = -asc;
  (growMemViews(), HEAPF64)[(out >> 3) + 1] = desc;
  (growMemViews(), HEAPF64)[(out >> 3) + 2] = asc + desc;
  (growMemViews(), HEAPF64)[(out >> 3) + 3] = Math.max(1, Math.ceil(asc + desc));
  return 1;
}

function arecomp_text_width(utf8, px, bold, italic) {
  if (!Module.__arecompTextCtx) return 0;
  return Module.__arecompTextCtx(px, bold, italic).measureText(UTF8ToString(utf8)).width;
}

function arecomp_text_wrap(utf8, px, bold, italic, wrapw, out) {
  if (!Module.__arecompTextLayout) return 0;
  var L = Module.__arecompTextLayout(UTF8ToString(utf8), px, bold, italic, wrapw);
  (growMemViews(), HEAPF64)[out >> 3] = L.w;
  (growMemViews(), HEAPF64)[(out >> 3) + 1] = L.h;
  return 1;
}

function arecomp_text_draw(utf8, px, bold, italic, wrapw, align, outline, dst, w, h) {
  var text = UTF8ToString(utf8);
  var L = Module.__arecompTextLayout(text, px, bold, italic, wrapw);
  var cv = new OffscreenCanvas(w, h), c = cv.getContext("2d");
  c.font = (italic ? "italic " : "") + (bold ? "bold " : "") + px + "px sans-serif";
  c.textBaseline = "alphabetic";
  c.fillStyle = "#fff";
  c.strokeStyle = "#fff";
  c.lineWidth = 2;
  c.lineJoin = "round";
  for (var i = 0; i < L.lines.length; i++) {
    var tw = c.measureText(L.lines[i]).width, x = 0;
    if (align === 0) x = (w - tw) / 2; else if (align === 2) x = w - tw;
    var y = i * L.lineH + L.asc;
    if (outline) c.strokeText(L.lines[i], x, y); else c.fillText(L.lines[i], x, y);
  }
  var img = c.getImageData(0, 0, w, h).data;
  for (var p = 0; p < img.length; p += 4) {
    var a = img[p + 3];
    (growMemViews(), HEAPU8)[dst + p] = a;
    (growMemViews(), HEAPU8)[dst + p + 1] = a;
    (growMemViews(), HEAPU8)[dst + p + 2] = a;
    (growMemViews(), HEAPU8)[dst + p + 3] = a;
  }
}


var _arecomp_cheat_scan, _free, _arecomp_cheat_filter, _arecomp_cheat_read, _arecomp_cheat_write_at, _arecomp_cheat_undo, _arecomp_cheat_inside, _arecomp_cheat_tag, _arecomp_cheat_filter_near, _arecomp_cheat_find_near, _arecomp_cheat_count_near, _arecomp_cheat_count, _arecomp_cheat_at, _arecomp_cheat_reset, _arecomp_dump_recent, _arecomp_dump_hist, _pthread_self, _malloc, _arecomp_frame_count, _arecomp_input_pointer, _arecomp_input_key, _arecomp_alert_click, _arecomp_resize, _arecomp_http_event, _arecomp_http_pending, _arecomp_start, _main, _arecomp_audio_pump, _arecomp_audio_selftest, _arecomp_audio_stat, _arecomp_set_online, _arecomp_dump_threads, __emscripten_tls_init, __emscripten_set_offscreencanvas_size_on_thread, __emscripten_thread_init, ___set_thread_state, __emscripten_thread_crashed, __emscripten_run_js_on_main_thread_done, __emscripten_run_js_on_main_thread, __emscripten_thread_free_data, __emscripten_thread_exit, __emscripten_check_mailbox, _emscripten_stack_set_limits, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, __indirect_function_table, wasmTable;

function assignWasmExports(wasmExports) {
  _arecomp_cheat_scan = Module["_arecomp_cheat_scan"] = wasmExports["arecomp_cheat_scan"];
  _free = Module["_free"] = wasmExports["free"];
  _arecomp_cheat_filter = Module["_arecomp_cheat_filter"] = wasmExports["arecomp_cheat_filter"];
  _arecomp_cheat_read = Module["_arecomp_cheat_read"] = wasmExports["arecomp_cheat_read"];
  _arecomp_cheat_write_at = Module["_arecomp_cheat_write_at"] = wasmExports["arecomp_cheat_write_at"];
  _arecomp_cheat_undo = Module["_arecomp_cheat_undo"] = wasmExports["arecomp_cheat_undo"];
  _arecomp_cheat_inside = Module["_arecomp_cheat_inside"] = wasmExports["arecomp_cheat_inside"];
  _arecomp_cheat_tag = Module["_arecomp_cheat_tag"] = wasmExports["arecomp_cheat_tag"];
  _arecomp_cheat_filter_near = Module["_arecomp_cheat_filter_near"] = wasmExports["arecomp_cheat_filter_near"];
  _arecomp_cheat_find_near = Module["_arecomp_cheat_find_near"] = wasmExports["arecomp_cheat_find_near"];
  _arecomp_cheat_count_near = Module["_arecomp_cheat_count_near"] = wasmExports["arecomp_cheat_count_near"];
  _arecomp_cheat_count = Module["_arecomp_cheat_count"] = wasmExports["arecomp_cheat_count"];
  _arecomp_cheat_at = Module["_arecomp_cheat_at"] = wasmExports["arecomp_cheat_at"];
  _arecomp_cheat_reset = Module["_arecomp_cheat_reset"] = wasmExports["arecomp_cheat_reset"];
  _arecomp_dump_recent = Module["_arecomp_dump_recent"] = wasmExports["arecomp_dump_recent"];
  _arecomp_dump_hist = Module["_arecomp_dump_hist"] = wasmExports["arecomp_dump_hist"];
  _pthread_self = wasmExports["pthread_self"];
  _malloc = Module["_malloc"] = wasmExports["malloc"];
  _arecomp_frame_count = Module["_arecomp_frame_count"] = wasmExports["arecomp_frame_count"];
  _arecomp_input_pointer = Module["_arecomp_input_pointer"] = wasmExports["arecomp_input_pointer"];
  _arecomp_input_key = Module["_arecomp_input_key"] = wasmExports["arecomp_input_key"];
  _arecomp_alert_click = Module["_arecomp_alert_click"] = wasmExports["arecomp_alert_click"];
  _arecomp_resize = Module["_arecomp_resize"] = wasmExports["arecomp_resize"];
  _arecomp_http_event = Module["_arecomp_http_event"] = wasmExports["arecomp_http_event"];
  _arecomp_http_pending = Module["_arecomp_http_pending"] = wasmExports["arecomp_http_pending"];
  _arecomp_start = Module["_arecomp_start"] = wasmExports["arecomp_start"];
  _main = Module["_main"] = wasmExports["main"];
  _arecomp_audio_pump = Module["_arecomp_audio_pump"] = wasmExports["arecomp_audio_pump"];
  _arecomp_audio_selftest = Module["_arecomp_audio_selftest"] = wasmExports["arecomp_audio_selftest"];
  _arecomp_audio_stat = Module["_arecomp_audio_stat"] = wasmExports["arecomp_audio_stat"];
  _arecomp_set_online = Module["_arecomp_set_online"] = wasmExports["arecomp_set_online"];
  _arecomp_dump_threads = Module["_arecomp_dump_threads"] = wasmExports["arecomp_dump_threads"];
  __emscripten_tls_init = wasmExports["_emscripten_tls_init"];
  __emscripten_set_offscreencanvas_size_on_thread = wasmExports["_emscripten_set_offscreencanvas_size_on_thread"];
  __emscripten_thread_init = wasmExports["_emscripten_thread_init"];
  ___set_thread_state = wasmExports["__set_thread_state"];
  __emscripten_thread_crashed = wasmExports["_emscripten_thread_crashed"];
  __emscripten_run_js_on_main_thread_done = wasmExports["_emscripten_run_js_on_main_thread_done"];
  __emscripten_run_js_on_main_thread = wasmExports["_emscripten_run_js_on_main_thread"];
  __emscripten_thread_free_data = wasmExports["_emscripten_thread_free_data"];
  __emscripten_thread_exit = wasmExports["_emscripten_thread_exit"];
  __emscripten_check_mailbox = wasmExports["_emscripten_check_mailbox"];
  _emscripten_stack_set_limits = wasmExports["emscripten_stack_set_limits"];
  __emscripten_stack_restore = wasmExports["_emscripten_stack_restore"];
  __emscripten_stack_alloc = wasmExports["_emscripten_stack_alloc"];
  _emscripten_stack_get_current = wasmExports["emscripten_stack_get_current"];
  __indirect_function_table = wasmTable = wasmExports["__indirect_function_table"];
}

var wasmImports;

function assignWasmImports() {
  wasmImports = {
      __assert_fail: ___assert_fail,
      __pthread_create_js: ___pthread_create_js,
      __syscall_chdir: ___syscall_chdir,
      __syscall_dup: ___syscall_dup,
      __syscall_dup3: ___syscall_dup3,
      __syscall_faccessat: ___syscall_faccessat,
      __syscall_fcntl64: ___syscall_fcntl64,
      __syscall_fstat64: ___syscall_fstat64,
      __syscall_ftruncate64: ___syscall_ftruncate64,
      __syscall_getcwd: ___syscall_getcwd,
      __syscall_getdents64: ___syscall_getdents64,
      __syscall_ioctl: ___syscall_ioctl,
      __syscall_lstat64: ___syscall_lstat64,
      __syscall_mkdirat: ___syscall_mkdirat,
      __syscall_newfstatat: ___syscall_newfstatat,
      __syscall_openat: ___syscall_openat,
      __syscall_readlinkat: ___syscall_readlinkat,
      __syscall_renameat: ___syscall_renameat,
      __syscall_rmdir: ___syscall_rmdir,
      __syscall_stat64: ___syscall_stat64,
      __syscall_uname: ___syscall_uname,
      __syscall_unlinkat: ___syscall_unlinkat,
      _abort_js: __abort_js,
      _emscripten_init_main_thread_js: __emscripten_init_main_thread_js,
      _emscripten_notify_mailbox_postmessage: __emscripten_notify_mailbox_postmessage,
      _emscripten_proxied_gl_context_activated_from_main_browser_thread: __emscripten_proxied_gl_context_activated_from_main_browser_thread,
      _emscripten_receive_on_main_thread_js: __emscripten_receive_on_main_thread_js,
      _emscripten_thread_cleanup: __emscripten_thread_cleanup,
      _emscripten_thread_mailbox_await: __emscripten_thread_mailbox_await,
      _emscripten_thread_set_strongref: __emscripten_thread_set_strongref,
      _emscripten_webgl_do_commit_frame: __emscripten_webgl_do_commit_frame,
      _emscripten_webgl_do_create_context: __emscripten_webgl_do_create_context,
      _emscripten_webgl_make_context_current_calling_thread: __emscripten_webgl_make_context_current_calling_thread,
      _gmtime_js: __gmtime_js,
      _localtime_js: __localtime_js,
      _mktime_js: __mktime_js,
      _tzset_js: __tzset_js,
      arecomp_text_draw,
      arecomp_text_measure,
      arecomp_text_metrics,
      arecomp_text_setup,
      arecomp_text_width,
      arecomp_text_wrap,
      clock_time_get: _clock_time_get,
      emscripten_asm_const_async_on_main_thread: _emscripten_asm_const_async_on_main_thread,
      emscripten_asm_const_int: _emscripten_asm_const_int,
      emscripten_asm_const_int_sync_on_main_thread: _emscripten_asm_const_int_sync_on_main_thread,
      emscripten_check_blocking_allowed: _emscripten_check_blocking_allowed,
      emscripten_date_now: _emscripten_date_now,
      emscripten_err: _emscripten_err,
      emscripten_exit_with_live_runtime: _emscripten_exit_with_live_runtime,
      emscripten_get_canvas_element_size: _emscripten_get_canvas_element_size,
      emscripten_get_heap_max: _emscripten_get_heap_max,
      emscripten_get_now: _emscripten_get_now,
      emscripten_glActiveTexture: _emscripten_glActiveTexture,
      emscripten_glAttachShader: _emscripten_glAttachShader,
      emscripten_glBeginQuery: _emscripten_glBeginQuery,
      emscripten_glBeginTransformFeedback: _emscripten_glBeginTransformFeedback,
      emscripten_glBindAttribLocation: _emscripten_glBindAttribLocation,
      emscripten_glBindBuffer: _emscripten_glBindBuffer,
      emscripten_glBindBufferBase: _emscripten_glBindBufferBase,
      emscripten_glBindBufferRange: _emscripten_glBindBufferRange,
      emscripten_glBindFramebuffer: _emscripten_glBindFramebuffer,
      emscripten_glBindRenderbuffer: _emscripten_glBindRenderbuffer,
      emscripten_glBindSampler: _emscripten_glBindSampler,
      emscripten_glBindTexture: _emscripten_glBindTexture,
      emscripten_glBindTransformFeedback: _emscripten_glBindTransformFeedback,
      emscripten_glBindVertexArray: _emscripten_glBindVertexArray,
      emscripten_glBlendColor: _emscripten_glBlendColor,
      emscripten_glBlendEquation: _emscripten_glBlendEquation,
      emscripten_glBlendEquationSeparate: _emscripten_glBlendEquationSeparate,
      emscripten_glBlendFunc: _emscripten_glBlendFunc,
      emscripten_glBlendFuncSeparate: _emscripten_glBlendFuncSeparate,
      emscripten_glBlitFramebuffer: _emscripten_glBlitFramebuffer,
      emscripten_glBufferData: _emscripten_glBufferData,
      emscripten_glBufferSubData: _emscripten_glBufferSubData,
      emscripten_glCheckFramebufferStatus: _emscripten_glCheckFramebufferStatus,
      emscripten_glClear: _emscripten_glClear,
      emscripten_glClearBufferfi: _emscripten_glClearBufferfi,
      emscripten_glClearBufferfv: _emscripten_glClearBufferfv,
      emscripten_glClearBufferiv: _emscripten_glClearBufferiv,
      emscripten_glClearBufferuiv: _emscripten_glClearBufferuiv,
      emscripten_glClearColor: _emscripten_glClearColor,
      emscripten_glClearDepthf: _emscripten_glClearDepthf,
      emscripten_glClearStencil: _emscripten_glClearStencil,
      emscripten_glClientWaitSync: _emscripten_glClientWaitSync,
      emscripten_glColorMask: _emscripten_glColorMask,
      emscripten_glCompileShader: _emscripten_glCompileShader,
      emscripten_glCompressedTexImage2D: _emscripten_glCompressedTexImage2D,
      emscripten_glCompressedTexImage3D: _emscripten_glCompressedTexImage3D,
      emscripten_glCompressedTexSubImage2D: _emscripten_glCompressedTexSubImage2D,
      emscripten_glCompressedTexSubImage3D: _emscripten_glCompressedTexSubImage3D,
      emscripten_glCopyBufferSubData: _emscripten_glCopyBufferSubData,
      emscripten_glCopyTexImage2D: _emscripten_glCopyTexImage2D,
      emscripten_glCopyTexSubImage2D: _emscripten_glCopyTexSubImage2D,
      emscripten_glCopyTexSubImage3D: _emscripten_glCopyTexSubImage3D,
      emscripten_glCreateProgram: _emscripten_glCreateProgram,
      emscripten_glCreateShader: _emscripten_glCreateShader,
      emscripten_glCullFace: _emscripten_glCullFace,
      emscripten_glDeleteBuffers: _emscripten_glDeleteBuffers,
      emscripten_glDeleteFramebuffers: _emscripten_glDeleteFramebuffers,
      emscripten_glDeleteProgram: _emscripten_glDeleteProgram,
      emscripten_glDeleteQueries: _emscripten_glDeleteQueries,
      emscripten_glDeleteRenderbuffers: _emscripten_glDeleteRenderbuffers,
      emscripten_glDeleteSamplers: _emscripten_glDeleteSamplers,
      emscripten_glDeleteShader: _emscripten_glDeleteShader,
      emscripten_glDeleteSync: _emscripten_glDeleteSync,
      emscripten_glDeleteTextures: _emscripten_glDeleteTextures,
      emscripten_glDeleteTransformFeedbacks: _emscripten_glDeleteTransformFeedbacks,
      emscripten_glDeleteVertexArrays: _emscripten_glDeleteVertexArrays,
      emscripten_glDepthFunc: _emscripten_glDepthFunc,
      emscripten_glDepthMask: _emscripten_glDepthMask,
      emscripten_glDepthRangef: _emscripten_glDepthRangef,
      emscripten_glDetachShader: _emscripten_glDetachShader,
      emscripten_glDisable: _emscripten_glDisable,
      emscripten_glDisableVertexAttribArray: _emscripten_glDisableVertexAttribArray,
      emscripten_glDrawArrays: _emscripten_glDrawArrays,
      emscripten_glDrawArraysInstanced: _emscripten_glDrawArraysInstanced,
      emscripten_glDrawBuffers: _emscripten_glDrawBuffers,
      emscripten_glDrawElements: _emscripten_glDrawElements,
      emscripten_glDrawElementsInstanced: _emscripten_glDrawElementsInstanced,
      emscripten_glDrawRangeElements: _emscripten_glDrawRangeElements,
      emscripten_glEnable: _emscripten_glEnable,
      emscripten_glEnableVertexAttribArray: _emscripten_glEnableVertexAttribArray,
      emscripten_glEndQuery: _emscripten_glEndQuery,
      emscripten_glEndTransformFeedback: _emscripten_glEndTransformFeedback,
      emscripten_glFenceSync: _emscripten_glFenceSync,
      emscripten_glFinish: _emscripten_glFinish,
      emscripten_glFlush: _emscripten_glFlush,
      emscripten_glFlushMappedBufferRange: _emscripten_glFlushMappedBufferRange,
      emscripten_glFramebufferRenderbuffer: _emscripten_glFramebufferRenderbuffer,
      emscripten_glFramebufferTexture2D: _emscripten_glFramebufferTexture2D,
      emscripten_glFramebufferTextureLayer: _emscripten_glFramebufferTextureLayer,
      emscripten_glFrontFace: _emscripten_glFrontFace,
      emscripten_glGenBuffers: _emscripten_glGenBuffers,
      emscripten_glGenFramebuffers: _emscripten_glGenFramebuffers,
      emscripten_glGenQueries: _emscripten_glGenQueries,
      emscripten_glGenRenderbuffers: _emscripten_glGenRenderbuffers,
      emscripten_glGenSamplers: _emscripten_glGenSamplers,
      emscripten_glGenTextures: _emscripten_glGenTextures,
      emscripten_glGenTransformFeedbacks: _emscripten_glGenTransformFeedbacks,
      emscripten_glGenVertexArrays: _emscripten_glGenVertexArrays,
      emscripten_glGenerateMipmap: _emscripten_glGenerateMipmap,
      emscripten_glGetActiveAttrib: _emscripten_glGetActiveAttrib,
      emscripten_glGetActiveUniform: _emscripten_glGetActiveUniform,
      emscripten_glGetActiveUniformBlockName: _emscripten_glGetActiveUniformBlockName,
      emscripten_glGetActiveUniformBlockiv: _emscripten_glGetActiveUniformBlockiv,
      emscripten_glGetActiveUniformsiv: _emscripten_glGetActiveUniformsiv,
      emscripten_glGetAttachedShaders: _emscripten_glGetAttachedShaders,
      emscripten_glGetAttribLocation: _emscripten_glGetAttribLocation,
      emscripten_glGetBooleanv: _emscripten_glGetBooleanv,
      emscripten_glGetBufferParameteri64v: _emscripten_glGetBufferParameteri64v,
      emscripten_glGetBufferParameteriv: _emscripten_glGetBufferParameteriv,
      emscripten_glGetBufferPointerv: _emscripten_glGetBufferPointerv,
      emscripten_glGetError: _emscripten_glGetError,
      emscripten_glGetFloatv: _emscripten_glGetFloatv,
      emscripten_glGetFragDataLocation: _emscripten_glGetFragDataLocation,
      emscripten_glGetFramebufferAttachmentParameteriv: _emscripten_glGetFramebufferAttachmentParameteriv,
      emscripten_glGetInteger64i_v: _emscripten_glGetInteger64i_v,
      emscripten_glGetInteger64v: _emscripten_glGetInteger64v,
      emscripten_glGetIntegeri_v: _emscripten_glGetIntegeri_v,
      emscripten_glGetIntegerv: _emscripten_glGetIntegerv,
      emscripten_glGetInternalformativ: _emscripten_glGetInternalformativ,
      emscripten_glGetProgramBinary: _emscripten_glGetProgramBinary,
      emscripten_glGetProgramInfoLog: _emscripten_glGetProgramInfoLog,
      emscripten_glGetProgramiv: _emscripten_glGetProgramiv,
      emscripten_glGetQueryObjectuiv: _emscripten_glGetQueryObjectuiv,
      emscripten_glGetQueryiv: _emscripten_glGetQueryiv,
      emscripten_glGetRenderbufferParameteriv: _emscripten_glGetRenderbufferParameteriv,
      emscripten_glGetSamplerParameterfv: _emscripten_glGetSamplerParameterfv,
      emscripten_glGetSamplerParameteriv: _emscripten_glGetSamplerParameteriv,
      emscripten_glGetShaderInfoLog: _emscripten_glGetShaderInfoLog,
      emscripten_glGetShaderPrecisionFormat: _emscripten_glGetShaderPrecisionFormat,
      emscripten_glGetShaderSource: _emscripten_glGetShaderSource,
      emscripten_glGetShaderiv: _emscripten_glGetShaderiv,
      emscripten_glGetString: _emscripten_glGetString,
      emscripten_glGetStringi: _emscripten_glGetStringi,
      emscripten_glGetSynciv: _emscripten_glGetSynciv,
      emscripten_glGetTexParameterfv: _emscripten_glGetTexParameterfv,
      emscripten_glGetTexParameteriv: _emscripten_glGetTexParameteriv,
      emscripten_glGetTransformFeedbackVarying: _emscripten_glGetTransformFeedbackVarying,
      emscripten_glGetUniformBlockIndex: _emscripten_glGetUniformBlockIndex,
      emscripten_glGetUniformIndices: _emscripten_glGetUniformIndices,
      emscripten_glGetUniformLocation: _emscripten_glGetUniformLocation,
      emscripten_glGetUniformfv: _emscripten_glGetUniformfv,
      emscripten_glGetUniformiv: _emscripten_glGetUniformiv,
      emscripten_glGetUniformuiv: _emscripten_glGetUniformuiv,
      emscripten_glGetVertexAttribIiv: _emscripten_glGetVertexAttribIiv,
      emscripten_glGetVertexAttribIuiv: _emscripten_glGetVertexAttribIuiv,
      emscripten_glGetVertexAttribPointerv: _emscripten_glGetVertexAttribPointerv,
      emscripten_glGetVertexAttribfv: _emscripten_glGetVertexAttribfv,
      emscripten_glGetVertexAttribiv: _emscripten_glGetVertexAttribiv,
      emscripten_glHint: _emscripten_glHint,
      emscripten_glInvalidateFramebuffer: _emscripten_glInvalidateFramebuffer,
      emscripten_glInvalidateSubFramebuffer: _emscripten_glInvalidateSubFramebuffer,
      emscripten_glIsBuffer: _emscripten_glIsBuffer,
      emscripten_glIsEnabled: _emscripten_glIsEnabled,
      emscripten_glIsFramebuffer: _emscripten_glIsFramebuffer,
      emscripten_glIsProgram: _emscripten_glIsProgram,
      emscripten_glIsQuery: _emscripten_glIsQuery,
      emscripten_glIsRenderbuffer: _emscripten_glIsRenderbuffer,
      emscripten_glIsSampler: _emscripten_glIsSampler,
      emscripten_glIsShader: _emscripten_glIsShader,
      emscripten_glIsSync: _emscripten_glIsSync,
      emscripten_glIsTexture: _emscripten_glIsTexture,
      emscripten_glIsTransformFeedback: _emscripten_glIsTransformFeedback,
      emscripten_glIsVertexArray: _emscripten_glIsVertexArray,
      emscripten_glLineWidth: _emscripten_glLineWidth,
      emscripten_glLinkProgram: _emscripten_glLinkProgram,
      emscripten_glMapBufferRange: _emscripten_glMapBufferRange,
      emscripten_glPauseTransformFeedback: _emscripten_glPauseTransformFeedback,
      emscripten_glPixelStorei: _emscripten_glPixelStorei,
      emscripten_glPolygonOffset: _emscripten_glPolygonOffset,
      emscripten_glProgramBinary: _emscripten_glProgramBinary,
      emscripten_glProgramParameteri: _emscripten_glProgramParameteri,
      emscripten_glReadBuffer: _emscripten_glReadBuffer,
      emscripten_glReadPixels: _emscripten_glReadPixels,
      emscripten_glReleaseShaderCompiler: _emscripten_glReleaseShaderCompiler,
      emscripten_glRenderbufferStorage: _emscripten_glRenderbufferStorage,
      emscripten_glRenderbufferStorageMultisample: _emscripten_glRenderbufferStorageMultisample,
      emscripten_glResumeTransformFeedback: _emscripten_glResumeTransformFeedback,
      emscripten_glSampleCoverage: _emscripten_glSampleCoverage,
      emscripten_glSamplerParameterf: _emscripten_glSamplerParameterf,
      emscripten_glSamplerParameterfv: _emscripten_glSamplerParameterfv,
      emscripten_glSamplerParameteri: _emscripten_glSamplerParameteri,
      emscripten_glSamplerParameteriv: _emscripten_glSamplerParameteriv,
      emscripten_glScissor: _emscripten_glScissor,
      emscripten_glShaderBinary: _emscripten_glShaderBinary,
      emscripten_glShaderSource: _emscripten_glShaderSource,
      emscripten_glStencilFunc: _emscripten_glStencilFunc,
      emscripten_glStencilFuncSeparate: _emscripten_glStencilFuncSeparate,
      emscripten_glStencilMask: _emscripten_glStencilMask,
      emscripten_glStencilMaskSeparate: _emscripten_glStencilMaskSeparate,
      emscripten_glStencilOp: _emscripten_glStencilOp,
      emscripten_glStencilOpSeparate: _emscripten_glStencilOpSeparate,
      emscripten_glTexImage2D: _emscripten_glTexImage2D,
      emscripten_glTexImage3D: _emscripten_glTexImage3D,
      emscripten_glTexParameterf: _emscripten_glTexParameterf,
      emscripten_glTexParameterfv: _emscripten_glTexParameterfv,
      emscripten_glTexParameteri: _emscripten_glTexParameteri,
      emscripten_glTexParameteriv: _emscripten_glTexParameteriv,
      emscripten_glTexStorage2D: _emscripten_glTexStorage2D,
      emscripten_glTexStorage3D: _emscripten_glTexStorage3D,
      emscripten_glTexSubImage2D: _emscripten_glTexSubImage2D,
      emscripten_glTexSubImage3D: _emscripten_glTexSubImage3D,
      emscripten_glTransformFeedbackVaryings: _emscripten_glTransformFeedbackVaryings,
      emscripten_glUniform1f: _emscripten_glUniform1f,
      emscripten_glUniform1fv: _emscripten_glUniform1fv,
      emscripten_glUniform1i: _emscripten_glUniform1i,
      emscripten_glUniform1iv: _emscripten_glUniform1iv,
      emscripten_glUniform1ui: _emscripten_glUniform1ui,
      emscripten_glUniform1uiv: _emscripten_glUniform1uiv,
      emscripten_glUniform2f: _emscripten_glUniform2f,
      emscripten_glUniform2fv: _emscripten_glUniform2fv,
      emscripten_glUniform2i: _emscripten_glUniform2i,
      emscripten_glUniform2iv: _emscripten_glUniform2iv,
      emscripten_glUniform2ui: _emscripten_glUniform2ui,
      emscripten_glUniform2uiv: _emscripten_glUniform2uiv,
      emscripten_glUniform3f: _emscripten_glUniform3f,
      emscripten_glUniform3fv: _emscripten_glUniform3fv,
      emscripten_glUniform3i: _emscripten_glUniform3i,
      emscripten_glUniform3iv: _emscripten_glUniform3iv,
      emscripten_glUniform3ui: _emscripten_glUniform3ui,
      emscripten_glUniform3uiv: _emscripten_glUniform3uiv,
      emscripten_glUniform4f: _emscripten_glUniform4f,
      emscripten_glUniform4fv: _emscripten_glUniform4fv,
      emscripten_glUniform4i: _emscripten_glUniform4i,
      emscripten_glUniform4iv: _emscripten_glUniform4iv,
      emscripten_glUniform4ui: _emscripten_glUniform4ui,
      emscripten_glUniform4uiv: _emscripten_glUniform4uiv,
      emscripten_glUniformBlockBinding: _emscripten_glUniformBlockBinding,
      emscripten_glUniformMatrix2fv: _emscripten_glUniformMatrix2fv,
      emscripten_glUniformMatrix2x3fv: _emscripten_glUniformMatrix2x3fv,
      emscripten_glUniformMatrix2x4fv: _emscripten_glUniformMatrix2x4fv,
      emscripten_glUniformMatrix3fv: _emscripten_glUniformMatrix3fv,
      emscripten_glUniformMatrix3x2fv: _emscripten_glUniformMatrix3x2fv,
      emscripten_glUniformMatrix3x4fv: _emscripten_glUniformMatrix3x4fv,
      emscripten_glUniformMatrix4fv: _emscripten_glUniformMatrix4fv,
      emscripten_glUniformMatrix4x2fv: _emscripten_glUniformMatrix4x2fv,
      emscripten_glUniformMatrix4x3fv: _emscripten_glUniformMatrix4x3fv,
      emscripten_glUnmapBuffer: _emscripten_glUnmapBuffer,
      emscripten_glUseProgram: _emscripten_glUseProgram,
      emscripten_glValidateProgram: _emscripten_glValidateProgram,
      emscripten_glVertexAttrib1f: _emscripten_glVertexAttrib1f,
      emscripten_glVertexAttrib1fv: _emscripten_glVertexAttrib1fv,
      emscripten_glVertexAttrib2f: _emscripten_glVertexAttrib2f,
      emscripten_glVertexAttrib2fv: _emscripten_glVertexAttrib2fv,
      emscripten_glVertexAttrib3f: _emscripten_glVertexAttrib3f,
      emscripten_glVertexAttrib3fv: _emscripten_glVertexAttrib3fv,
      emscripten_glVertexAttrib4f: _emscripten_glVertexAttrib4f,
      emscripten_glVertexAttrib4fv: _emscripten_glVertexAttrib4fv,
      emscripten_glVertexAttribDivisor: _emscripten_glVertexAttribDivisor,
      emscripten_glVertexAttribI4i: _emscripten_glVertexAttribI4i,
      emscripten_glVertexAttribI4iv: _emscripten_glVertexAttribI4iv,
      emscripten_glVertexAttribI4ui: _emscripten_glVertexAttribI4ui,
      emscripten_glVertexAttribI4uiv: _emscripten_glVertexAttribI4uiv,
      emscripten_glVertexAttribIPointer: _emscripten_glVertexAttribIPointer,
      emscripten_glVertexAttribPointer: _emscripten_glVertexAttribPointer,
      emscripten_glViewport: _emscripten_glViewport,
      emscripten_glWaitSync: _emscripten_glWaitSync,
      emscripten_out: _emscripten_out,
      emscripten_resize_heap: _emscripten_resize_heap,
      emscripten_runtime_keepalive_push: _emscripten_runtime_keepalive_push,
      emscripten_set_canvas_element_size: _emscripten_set_canvas_element_size,
      emscripten_set_main_loop: _emscripten_set_main_loop,
      emscripten_set_main_loop_timing: _emscripten_set_main_loop_timing,
      emscripten_supports_offscreencanvas: _emscripten_supports_offscreencanvas,
      emscripten_unwind_to_js_event_loop: _emscripten_unwind_to_js_event_loop,
      environ_get: _environ_get,
      environ_sizes_get: _environ_sizes_get,
      exit: _exit,
      fd_close: _fd_close,
      fd_fdstat_get: _fd_fdstat_get,
      fd_pread: _fd_pread,
      fd_pwrite: _fd_pwrite,
      fd_read: _fd_read,
      fd_seek: _fd_seek,
      fd_write: _fd_write,
      glGetBufferSubData: _glGetBufferSubData,
      memory: wasmMemory,
      osl_js_feed,
      osl_js_played,
      osl_js_state,
      random_get: _random_get
  };
}




function applySignatureConversions(wasmExports) {
  var makeWrapper__p = f => a0 => f(BigInt(a0));
  var makeWrapper_p = f => () => Number(f());
  var makeWrapper_pp = f => a0 => Number(f(BigInt(a0)));
  var makeWrapper___PP = f => (a0, a1, a2) => f(a0, BigInt(a1 ? a1 : 0), BigInt(a2 ? a2 : 0));
  var makeWrapper__pp__ = f => (a0, a1, a2, a3) => f(BigInt(a0), BigInt(a1), a2, a3);
  var makeWrapper__p_____ = f => (a0, a1, a2, a3, a4, a5) => f(BigInt(a0), a1, a2, a3, a4, a5);
  var makeWrapper__p___ = f => (a0, a1, a2, a3) => f(BigInt(a0), a1, a2, a3);
  var makeWrapper___p_p_ = f => (a0, a1, a2, a3, a4) => f(a0, BigInt(a1), a2, BigInt(a3), a4);
  var makeWrapper__pp = f => (a0, a1) => f(BigInt(a0), BigInt(a1));
  var origExports = wasmExports;
  wasmExports = {};
  wasmExports["free"] = makeWrapper__p(origExports["free"]);
  wasmExports["pthread_self"] = makeWrapper_p(origExports["pthread_self"]);
  wasmExports["malloc"] = makeWrapper_pp(origExports["malloc"]);
  wasmExports["main"] = makeWrapper___PP(origExports["main"]);
  wasmExports["_emscripten_tls_init"] = makeWrapper_p(origExports["_emscripten_tls_init"]);
  wasmExports["_emscripten_set_offscreencanvas_size_on_thread"] = makeWrapper__pp__(origExports["_emscripten_set_offscreencanvas_size_on_thread"]);
  wasmExports["_emscripten_thread_init"] = makeWrapper__p_____(origExports["_emscripten_thread_init"]);
  wasmExports["__set_thread_state"] = makeWrapper__p___(origExports["__set_thread_state"]);
  wasmExports["_emscripten_run_js_on_main_thread_done"] = makeWrapper__pp__(origExports["_emscripten_run_js_on_main_thread_done"]);
  wasmExports["_emscripten_run_js_on_main_thread"] = makeWrapper___p_p_(origExports["_emscripten_run_js_on_main_thread"]);
  wasmExports["_emscripten_thread_free_data"] = makeWrapper__p(origExports["_emscripten_thread_free_data"]);
  wasmExports["_emscripten_thread_exit"] = makeWrapper__p(origExports["_emscripten_thread_exit"]);
  wasmExports["emscripten_stack_set_limits"] = makeWrapper__pp(origExports["emscripten_stack_set_limits"]);
  wasmExports["_emscripten_stack_restore"] = makeWrapper__p(origExports["_emscripten_stack_restore"]);
  wasmExports["_emscripten_stack_alloc"] = makeWrapper_pp(origExports["_emscripten_stack_alloc"]);
  wasmExports["emscripten_stack_get_current"] = makeWrapper_p(origExports["emscripten_stack_get_current"]);
  Object.setPrototypeOf(wasmExports, origExports);
  return wasmExports;
}







var startWorker;

if (ENVIRONMENT_IS_PTHREAD) {

  var initializedJS = false;


  self.onunhandledrejection = e => {
    throw e.reason || e;
  };
  function handleMessage(e) {
    try {
      var msgData = e.data;

      var cmd = msgData.cmd;
      if (cmd == CMD_LOAD) {


        let messageQueue = [];
        self.onmessage = e => messageQueue.push(e);

        startWorker = () => {

          postMessage({
            cmd: CMD_LOADED
          });

          for (let msg of messageQueue) {
            handleMessage(msg);
          }

          self.onmessage = handleMessage;
        };


        for (const handler of msgData.handlers) {



          if (!Module[handler] || Module[handler].proxy) {
            Module[handler] = (...args) => {
              postMessage({
                cmd: CMD_CALL_HANDLER,
                handler,
                args
              });
            };

            if (handler == "print") out = Module[handler];
            if (handler == "printErr") err = Module[handler];
          }
        }
        wasmMemory = msgData.wasmMemory;
        updateMemoryViews();
        wasmModule = msgData.wasmModule;
        createWasm();
        run();
        startWorker();
      } else if (cmd == CMD_RUN) {



        establishStackSpace(msgData.pthread_ptr);

        __emscripten_thread_init(msgData.pthread_ptr,   0,   0,   1, 0, 0);
        PThread.receiveOffscreenCanvases(msgData);
        PThread.threadInitTLS();


        __emscripten_thread_mailbox_await(msgData.pthread_ptr);
        if (!initializedJS) {
          initializedJS = true;
        }
        try {
          invokeEntryPoint(msgData.start_routine, msgData.arg);
        } catch (ex) {
          if (ex != "unwind") {



            throw ex;
          }
        }
      } else if (cmd == CMD_CHECK_MAILBOX) {
        if (initializedJS) {
          checkMailbox();
        }
      } else if (cmd) {



        err(`worker: received unknown command ${cmd}`);
        err(msgData);
      }
    } catch (ex) {
      if (runtimeInitialized) __emscripten_thread_crashed();
      throw ex;
    }
  }
  self.onmessage = handleMessage;
}



function callMain() {
  var entryFunction = _main;
  var argc = 0;
  var argv = 0;
  try {
    var ret = entryFunction(argc, BigInt(argv));

    exitJS(ret,   true);
    return ret;
  } catch (e) {
    return handleException(e);
  }
}

async function run() {
  if ((ENVIRONMENT_IS_PTHREAD)) {
    initRuntime();
    return;
  }
  preRun();
  if (runDependencies) {
    await resolveRunDependencies();
  }
  var setStatus = Module["setStatus"];
  if (setStatus) {
    setStatus("Running...");

    await new Promise(resolve => setTimeout(resolve, 1));

    setTimeout(setStatus, 1, "");
  }
  if (ABORT) return;
  initRuntime();

  Module["onRuntimeInitialized"]?.();
  var noInitialRun = Module["noInitialRun"] || false;
  if (!noInitialRun) callMain();
  postRun();
}

var wasmExports;

if ((!(ENVIRONMENT_IS_PTHREAD))) {




  createWasm().then(() => run());
}
