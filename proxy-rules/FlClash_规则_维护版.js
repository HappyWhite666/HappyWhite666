// FlClash/Mihomo override script generated from Shadowrocket_规则_维护版.conf
// Source rules last reviewed 2026-11-02; selected general-purpose routing rules retained.
// Maintenance update 2026-12-08: all custom proxy rules now target one PROXY selector group.
// The imported proxy subscription continues to supply all nodes/provider groups.
// FlClash: Config -> active subscription -> More -> Override -> Script.
// Use Rule mode. Select a working proxy in the PROXY group. All personal routing rules target this same group.

const CUSTOM_RULES = [
  "DOMAIN-SUFFIX,nexushd.org,DIRECT",
  "PROCESS-NAME-WILDCARD,geph*.exe,DIRECT",
  // qBittorrent traffic direct when its connections reach the Mihomo core.
  "PROCESS-NAME,qbittorrent.exe,DIRECT",
  // Private networks corresponding to Shadowrocket skip-proxy intent.
  "DOMAIN,localhost,DIRECT",
  "DOMAIN-SUFFIX,local,DIRECT",
  "DOMAIN-SUFFIX,lan,DIRECT",
  "DOMAIN-SUFFIX,internal,DIRECT",
  "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
  "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
  "IP-CIDR,100.64.0.0/10,DIRECT,no-resolve",
  "IP-CIDR,169.254.0.0/16,DIRECT,no-resolve",
  "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
  "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
  "IP-CIDR6,::1/128,DIRECT,no-resolve",
  "IP-CIDR6,fc00::/7,DIRECT,no-resolve",
  "IP-CIDR6,fe80::/10,DIRECT,no-resolve",

  "DOMAIN-SUFFIX,microsoft.com,DIRECT",
  "DOMAIN-SUFFIX,windows.com,DIRECT",
  "DOMAIN-SUFFIX,windowsupdate.com,DIRECT",
  "DOMAIN-SUFFIX,msftconnecttest.com,DIRECT",
  "DOMAIN-SUFFIX,msftncsi.com,DIRECT",
  "DOMAIN-SUFFIX,live.com,DIRECT",
  "DOMAIN-SUFFIX,msftauth.net,DIRECT",

  "PROCESS-NAME-WILDCARD,*codex*.exe,PROXY",
  "PROCESS-NAME,ChatGPT.exe,PROXY",
  "PROCESS-NAME,Signal.exe,PROXY",

  // ========================================
  // OpenAI / ChatGPT
  // ========================================
  "DOMAIN-SUFFIX,chatgpt.com,PROXY",
  "DOMAIN-SUFFIX,openai.com,PROXY",
  "DOMAIN-SUFFIX,oaistatic.com,PROXY",
  "DOMAIN-SUFFIX,oaiusercontent.com,PROXY",

  // ========================================
  // Google
  // ========================================
  "DOMAIN-SUFFIX,google.com,PROXY",
  "DOMAIN-SUFFIX,googleapis.com,PROXY",
  "DOMAIN-SUFFIX,googleusercontent.com,PROXY",
  "DOMAIN-SUFFIX,gstatic.com,PROXY",
  "DOMAIN-SUFFIX,ggpht.com,PROXY",
  "DOMAIN-SUFFIX,gvt1.com,PROXY",
  "DOMAIN-SUFFIX,gvt2.com,PROXY",
  "DOMAIN-SUFFIX,googleadservices.com,PROXY",
  "DOMAIN-SUFFIX,googlesyndication.com,PROXY",
  "DOMAIN-SUFFIX,googletagmanager.com,PROXY",
  "DOMAIN-SUFFIX,google-analytics.com,PROXY",
  "DOMAIN-SUFFIX,googleapis.cn,PROXY",

  // Common Google country/region domains
  "DOMAIN-KEYWORD,google,PROXY",

  // ========================================
  // YouTube
  // ========================================
  "DOMAIN-SUFFIX,youtube.com,PROXY",
  "DOMAIN-SUFFIX,youtu.be,PROXY",
  "DOMAIN-SUFFIX,ytimg.com,PROXY",
  "DOMAIN-SUFFIX,googlevideo.com,PROXY",
  "DOMAIN-SUFFIX,youtube-nocookie.com,PROXY",
  "DOMAIN-SUFFIX,youtubei.googleapis.com,PROXY",

  // ========================================
  // Telegram
  // ========================================
  "DOMAIN-SUFFIX,t.me,PROXY",
  "DOMAIN-SUFFIX,telegram.org,PROXY",
  "DOMAIN-SUFFIX,telegram.me,PROXY",
  "DOMAIN-SUFFIX,telegra.ph,PROXY",
  "DOMAIN-SUFFIX,tdesktop.com,PROXY",
  "DOMAIN-SUFFIX,telesco.pe,PROXY",

  // Telegram IPv4
  "IP-CIDR,91.108.4.0/22,PROXY,no-resolve",
  "IP-CIDR,91.108.8.0/22,PROXY,no-resolve",
  "IP-CIDR,91.108.12.0/22,PROXY,no-resolve",
  "IP-CIDR,91.108.16.0/22,PROXY,no-resolve",
  "IP-CIDR,91.108.20.0/22,PROXY,no-resolve",
  "IP-CIDR,91.108.56.0/22,PROXY,no-resolve",
  "IP-CIDR,91.105.192.0/23,PROXY,no-resolve",
  "IP-CIDR,149.154.160.0/20,PROXY,no-resolve",
  "IP-CIDR,185.76.151.0/24,PROXY,no-resolve",

  // ========================================
  // Signal
  // Official Signal domains; *.signal.org is covered by DOMAIN-SUFFIX.
  // ========================================
  "DOMAIN-SUFFIX,signal.org,PROXY",
  "DOMAIN-SUFFIX,signal.art,PROXY",
  "DOMAIN-SUFFIX,signal.group,PROXY",
  "DOMAIN-SUFFIX,signal.link,PROXY",
  "DOMAIN-SUFFIX,signal.me,PROXY",
  "DOMAIN-SUFFIX,signal.tube,PROXY",

  // ========================================
  // Ente Photos
  // Main Ente domains; DOMAIN-SUFFIX covers API, Photos, accounts, albums, and current subdomains.
  // Keep legacy .io endpoints for app/API compatibility.
  // ========================================
  "DOMAIN-SUFFIX,ente.com,PROXY",
  "DOMAIN-SUFFIX,ente.io,PROXY",
  "DOMAIN-SUFFIX,ente.space,PROXY",

  // ========================================
  // Common foreign services that generally require proxy
  // ========================================

  // GitHub
  "DOMAIN-SUFFIX,github.com,PROXY",
  "DOMAIN-SUFFIX,githubusercontent.com,PROXY",
  "DOMAIN-SUFFIX,githubassets.com,PROXY",
  "DOMAIN-SUFFIX,github.io,PROXY",
  "DOMAIN-SUFFIX,github.dev,PROXY",

  // Reddit
  "DOMAIN-SUFFIX,reddit.com,PROXY",
  "DOMAIN-SUFFIX,redd.it,PROXY",
  "DOMAIN-SUFFIX,redditmedia.com,PROXY",
  "DOMAIN-SUFFIX,redditstatic.com,PROXY",

  // ========================================
  // X / Twitter
  // ========================================
  "DOMAIN-SUFFIX,x.com,PROXY",
  "DOMAIN-SUFFIX,twitter.com,PROXY",
  "DOMAIN-SUFFIX,t.co,PROXY",
  "DOMAIN-SUFFIX,twimg.com,PROXY",

  // ========================================
  // Instagram / Threads / Meta
  // ========================================

  // Instagram
  "DOMAIN-SUFFIX,instagram.com,PROXY",
  "DOMAIN-SUFFIX,cdninstagram.com,PROXY",
  "DOMAIN-SUFFIX,instagr.am,PROXY",
  "DOMAIN-SUFFIX,ig.me,PROXY",
  "DOMAIN-SUFFIX,igsonar.com,PROXY",

  // Threads
  // Current web domain + legacy domain kept for compatibility
  "DOMAIN-SUFFIX,threads.com,PROXY",
  "DOMAIN-SUFFIX,threads.net,PROXY",

  // Shared Meta infrastructure
  "DOMAIN-SUFFIX,facebook.com,PROXY",
  "DOMAIN-SUFFIX,facebook.net,PROXY",
  "DOMAIN-SUFFIX,fbcdn.net,PROXY",
  "DOMAIN-SUFFIX,fb.com,PROXY",
  "DOMAIN-SUFFIX,fbsbx.com,PROXY",
  "DOMAIN-SUFFIX,tfbnw.net,PROXY",

  // Discord
  "DOMAIN-SUFFIX,discord.com,PROXY",
  "DOMAIN-SUFFIX,discord.gg,PROXY",
  "DOMAIN-SUFFIX,discordapp.com,PROXY",
  "DOMAIN-SUFFIX,discordapp.net,PROXY",
  "DOMAIN-SUFFIX,discordcdn.com,PROXY",
  "DOMAIN-SUFFIX,discord.media,PROXY",

  // Wikipedia / Wikimedia
  "DOMAIN-SUFFIX,wikipedia.org,PROXY",
  "DOMAIN-SUFFIX,wikimedia.org,PROXY",
  "DOMAIN-SUFFIX,wikimediafoundation.org,PROXY",

  // Twitch
  "DOMAIN-SUFFIX,twitch.tv,PROXY",
  "DOMAIN-SUFFIX,twitchcdn.net,PROXY",
  "DOMAIN-SUFFIX,ttvnw.net,PROXY",
  "DOMAIN-SUFFIX,jtvnw.net,PROXY",

  // Medium
  "DOMAIN-SUFFIX,medium.com,PROXY",
  "DOMAIN-SUFFIX,mediumcdn.com,PROXY",

  // Dropbox
  "DOMAIN-SUFFIX,dropbox.com,PROXY",
  "DOMAIN-SUFFIX,dropboxapi.com,PROXY",
  "DOMAIN-SUFFIX,dropboxusercontent.com,PROXY",
  "DOMAIN-SUFFIX,dropboxstatic.com,PROXY",

  // Vimeo
  "DOMAIN-SUFFIX,vimeo.com,PROXY",
  "DOMAIN-SUFFIX,vimeocdn.com,PROXY",

  // ========================================
  // Steam
  // Store / Community / Web services -> PROXY
  // Game downloads / large content CDN -> DIRECT
  // ========================================

  // Large downloads / content delivery: DIRECT first
  "DOMAIN-SUFFIX,steamcontent.com,DIRECT",
  "DOMAIN-SUFFIX,steamserver.net,DIRECT",
  "DOMAIN,steampipe.akamaized.net,DIRECT",
  "DOMAIN,steamcdn-a.akamaihd.net,DIRECT",

  // Store / Community / account / chat: PROXY
  "DOMAIN-SUFFIX,steampowered.com,PROXY",
  "DOMAIN-SUFFIX,steamcommunity.com,PROXY",
  "DOMAIN-SUFFIX,steamstatic.com,PROXY",
  "DOMAIN-SUFFIX,steamusercontent.com,PROXY",
  "DOMAIN-SUFFIX,steam-chat.com,PROXY",
  "DOMAIN-SUFFIX,steamgames.com,PROXY",
  "DOMAIN-SUFFIX,steamstat.us,PROXY",
  "DOMAIN-SUFFIX,valvesoftware.com,PROXY",

  // ========================================
  // 1337x torrent index: published official domains
  // Website traffic only; torrent peer traffic remains separate.
  // ========================================
  "DOMAIN-SUFFIX,1337x.to,PROXY",
  "DOMAIN-SUFFIX,1337x.st,PROXY",
  "DOMAIN-SUFFIX,x1337x.ws,PROXY",
  "DOMAIN-SUFFIX,x1337x.eu,PROXY",
  "DOMAIN-SUFFIX,x1337x.se,PROXY",
  "DOMAIN-SUFFIX,x1337x.cc,PROXY",

  // Flyint account/landing website; includes to.flyintpro.com
  "DOMAIN-SUFFIX,flyintpro.com,PROXY",

  // ========================================
  // RuTracker website & mirror; BitTorrent peer traffic is separate
  // ========================================
  "DOMAIN-SUFFIX,rutracker.org,PROXY",
  "DOMAIN-SUFFIX,rutracker.net,PROXY",

  // ========================================
  // FitGirl and DODI Repacks website routing
  // ========================================
  "DOMAIN-SUFFIX,fitgirl-repacks.site,PROXY",
  "DOMAIN-SUFFIX,dodi-repacks.site,PROXY",

  // ========================================
  // Epic Games: known large download hosts go DIRECT before website rules
  // ========================================
  "DOMAIN,epicgames-download1.akamaized.net,DIRECT",
  "DOMAIN,fastly-download.epicgames.com,DIRECT",
  "DOMAIN,download.epicgames.com,DIRECT",
  "DOMAIN,download2.epicgames.com,DIRECT",
  "DOMAIN,download3.epicgames.com,DIRECT",
  "DOMAIN,download4.epicgames.com,DIRECT",

  // ========================================
  // AI assistants
  // ========================================
  "DOMAIN-SUFFIX,claude.ai,PROXY",
  "DOMAIN-SUFFIX,claude.com,PROXY",
  "DOMAIN-SUFFIX,anthropic.com,PROXY",
  "DOMAIN-SUFFIX,perplexity.ai,PROXY",
  "DOMAIN-SUFFIX,poe.com,PROXY",

  // ========================================
  // AI development
  // ========================================
  "DOMAIN-SUFFIX,huggingface.co,PROXY",
  "DOMAIN-SUFFIX,cursor.com,PROXY",
  "DOMAIN-SUFFIX,githubcopilot.com,PROXY",

  // ========================================
  // Research and LaTeX
  // ========================================
  "DOMAIN-SUFFIX,arxiv.org,PROXY",
  "DOMAIN-SUFFIX,openreview.net,PROXY",
  "DOMAIN-SUFFIX,semanticscholar.org,PROXY",
  "DOMAIN-SUFFIX,overleaf.com,PROXY",

  // ========================================
  // Game stores and accounts
  // ========================================
  "DOMAIN-SUFFIX,epicgames.com,PROXY",
  "DOMAIN-SUFFIX,rockstargames.com,PROXY",
  "DOMAIN-SUFFIX,gog.com,PROXY",
  "DOMAIN-SUFFIX,ea.com,PROXY",
  "DOMAIN-SUFFIX,ubisoft.com,PROXY",

  // ========================================
  // Music, video, reviews and archives
  // ========================================
  "DOMAIN-SUFFIX,spotify.com,PROXY",
  "DOMAIN-SUFFIX,netflix.com,PROXY",
  "DOMAIN-SUFFIX,letterboxd.com,PROXY",
  "DOMAIN-SUFFIX,archive.org,PROXY",

  // ========================================
  // Z-Library related domains / mirrors
  // Domains change frequently; keep this section easy to update.
  // ========================================
  "DOMAIN-SUFFIX,z-lib.sk,PROXY",
  "DOMAIN-SUFFIX,z-lib.fm,PROXY",
  "DOMAIN-SUFFIX,z-lib.gd,PROXY",
  "DOMAIN-SUFFIX,z-lib.gl,PROXY",
  "DOMAIN-SUFFIX,z-lib.fo,PROXY",
  "DOMAIN-SUFFIX,zlib.li,PROXY",
  "DOMAIN-SUFFIX,z-library.sk,PROXY",
  "DOMAIN-SUFFIX,1lib.sk,PROXY",
  "DOMAIN-SUFFIX,1-lib.sk,PROXY",
  "DOMAIN-SUFFIX,z-library.la,PROXY",
  "DOMAIN-SUFFIX,z-library.ec,PROXY",
  "DOMAIN-SUFFIX,library-access.sk,PROXY",
  "DOMAIN-SUFFIX,101wes.online,PROXY",
  "DOMAIN-SUFFIX,101su.ru,PROXY",
  "DOMAIN-SUFFIX,intcn.online,PROXY",
  "DOMAIN-SUFFIX,z-lib.rest,PROXY",
  "DOMAIN-SUFFIX,intl.su,PROXY",
  "DOMAIN-SUFFIX,fuckfbi.ru,PROXY",

  // ========================================
  // Mainland China bypass and proxy fallback
  // ========================================
  "GEOSITE,cn,DIRECT",
  "GEOIP,CN,DIRECT",
  "MATCH,PROXY",
];

function main(config) {
  const originalGroups = Array.isArray(config["proxy-groups"])
    ? config["proxy-groups"]
    : [];
  const proxies = Array.isArray(config.proxies) ? config.proxies : [];
  const providers = Object.keys(config["proxy-providers"] || {});
  const targetName = "PROXY";
  const obsoleteGroupName = "MY_PROXY";

  // Remove the old wrapper group if this script is applied to an already
  // overridden configuration. The base subscription and its other groups stay intact.
  const groups = originalGroups.filter(
    group => group && group.name !== obsoleteGroupName
  );

  const targetGroups = groups.filter(group => group && group.name === targetName);
  const groupByName = new Map(
    groups
      .filter(group => group && typeof group.name === "string")
      .map(group => [group.name, group])
  );

  // A group must not be added to PROXY if it already (directly or indirectly)
  // points back to PROXY; doing so would create a circular proxy-group reference.
  function referencesTarget(groupName, visited = new Set()) {
    if (groupName === targetName) return true;
    if (visited.has(groupName)) return false;

    const group = groupByName.get(groupName);
    if (!group || !Array.isArray(group.proxies)) return false;

    const nextVisited = new Set(visited);
    nextVisited.add(groupName);

    return group.proxies.some(
      name => typeof name === "string" &&
        groupByName.has(name) &&
        referencesTarget(name, nextVisited)
    );
  }

  const safeGroupNames = groups
    .filter(group =>
      group &&
      typeof group.name === "string" &&
      group.name !== targetName &&
      !referencesTarget(group.name)
    )
    .map(group => group.name);

  const proxyNames = proxies
    .filter(proxy => proxy && typeof proxy.name === "string")
    .map(proxy => proxy.name);

  // Preserve valid entries already present in any PROXY group, while removing
  // self-references, the obsolete wrapper, and groups that would create a cycle.
  const existingProxyNames = targetGroups.flatMap(group =>
    Array.isArray(group.proxies) ? group.proxies : []
  ).filter(name =>
    typeof name === "string" &&
    name !== targetName &&
    name !== obsoleteGroupName &&
    !(groupByName.has(name) && referencesTarget(name))
  );

  const candidates = [...new Set([
    ...existingProxyNames,
    ...safeGroupNames,
    ...proxyNames
  ])];

  const existingProviderNames = targetGroups.flatMap(group =>
    Array.isArray(group.use) ? group.use : []
  );
  const providerNames = [...new Set([...existingProviderNames, ...providers])];

  if (candidates.length === 0 && providerNames.length === 0) {
    throw new Error("No proxy nodes, groups, or providers found for the PROXY group");
  }

  // Reuse the existing PROXY group when present; otherwise create it.
  // This keeps every personal rule and the user's manual node selection on
  // the same group name, avoiding a second wrapper proxy group.
  const proxyGroup = targetGroups[0]
    ? { ...targetGroups[0], name: targetName, type: "select" }
    : { name: targetName, type: "select" };

  proxyGroup.proxies = candidates;
  if (providerNames.length > 0) {
    proxyGroup.use = providerNames;
  } else {
    delete proxyGroup.use;
  }

  // Keep all other subscription groups intact, replace duplicate PROXY entries
  // with one canonical group, and remove any stale MY_PROXY group.
  let inserted = false;
  config["proxy-groups"] = groups.reduce((result, group) => {
    if (group && group.name === targetName) {
      if (!inserted) {
        result.push(proxyGroup);
        inserted = true;
      }
      return result;
    }
    result.push(group);
    return result;
  }, []);

  if (!inserted) config["proxy-groups"].push(proxyGroup);

  // Keep the original script behavior: apply the personal routing rules
  // instead of the subscription's original rules.
  config["find-process-mode"] = "always";
  config.rules = [...CUSTOM_RULES];

  return config;
}