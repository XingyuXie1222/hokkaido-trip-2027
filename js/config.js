// ============================================================
// 站点全局配置（可在网页右上角「地图设置」中动态覆盖）
// ============================================================
window.TRIP_CONFIG = {
  // 留空时默认使用免 Key 的 Google Maps 嵌入式地图 + 一键直达 Google Maps 通勤路线；
  // 填入你的 Google Maps Embed API Key（该 API 的 Directions 模式免费无额度限制）后，
  // 页面顶部地图将自动切换为官方内嵌 Directions 视图，直接渲染换乘路线、距离与耗时。
  googleMapsEmbedApiKey: "",

  // 默认地图语言与地区
  language: "zh-CN",
  region: "JP"
};
