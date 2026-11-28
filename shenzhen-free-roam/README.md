# 深圳漫游 · Shenzhen Free Roam

参考并改编自 [huangserva/manhattan-free-roam](https://github.com/huangserva/manhattan-free-roam)。这是可以在浏览器里飞行、步行和驾驶的深圳福田首版，保留上游 MIT 许可证。

公开试玩：[GitHub Pages · 深圳漫游](https://ziziran97.github.io/shenzhen-free-roam/)，无需登录。

支持 GitHub Pages 子目录部署；地图、模型和贴图加载有超时处理，加载失败可重试。2026-11-28 已用 Chrome 检查 390 × 844 竖屏、844 × 390 横屏及摇杆按住/松开，并通过 17 项触控生命周期测试；这些不等同于 iOS、Android 真机多点触控验收。

## 这一版能做什么

- 福田约 3.8 × 4.4 km，WGS84 范围：114.039–114.076°E、22.524–22.564°N。
- 2,825 个楼块、3,610 段道路、1,120 条可搜索地点，来自下载的 OpenStreetMap 快照。楼块数包含建筑分部，不等于独立建筑数。
- 平安金融中心、市民中心、深圳会展中心、深圳证券交易所、深圳图书馆、深圳音乐厅：6 个程序地标简模，按对应 OSM 轮廓放置；莲花山公园也可直达。
- 自由飞行、落地步行、附近车辆驾驶、白天与夜景、小地图导航、自动巡游、灯光秀、中文地点搜索。
- 打开后自动进入无菜单的夜景飞行巡游，楼体彩灯、地标光束、SHENZHEN 灯阵和循环烟花直接启用；点击“退出全屏”恢复菜单、摇杆和可选操作，点击“进入全屏”重新播放夜景巡游。
- 默认铺满网页视口；浏览器原生全屏需要用户手势，首次点击画面或重新进入全屏时尝试申请。不支持原生全屏的手机浏览器仍可使用沉浸界面；Escape 也可恢复菜单。
- 手机提供左手模拟摇杆移动，右手单指滑动画面控制视角，可同时操作。飞行模式有上升/下降，步行模式有跳跃，驾驶模式有手刹；支持横竖屏与安全区布局。

## 本地打开

需要 Node.js 20.9+。Windows 可以双击 `启动深圳漫游.cmd`，或执行：

```powershell
npm install
npm run dev
```

用 Chrome 打开终端显示的地址，默认是 http://127.0.0.1:5183 。加载完成即自动播放夜景飞行巡游；退出全屏后可以选择地点、暂停巡游或使用触控摇杆自由移动。“操作说明”里有完整按键表。原有渲染程序无需安装即可使用网页。

```powershell
node tools/validate-shenzhen.mjs
node --test tools/mobile-controls.test.mjs tools/night-presentation.test.mjs
npm run build
npm run preview -- --host 127.0.0.1
```

`dist/` 是可部署的静态站点，不能直接双击 `index.html`，需通过 HTTP 服务打开。

## 地图与模型的准确性

道路和建筑轮廓来自 2026-11-27 下载的 OSM 数据；位置使用 WGS84，不混用高德、百度的偏移坐标。数据来源与获取时间保存在 `public/data-source.json`。

6 个深圳地标是原创程序简模，表现大体轮廓和体量，并非摄影测量或精确建筑模型。地标高度为建模参数；其余建筑优先读取 OSM 高度或层数，缺失时使用估算。地形展平，莲花山没有真实地形高差。未加载区域只有中性地面。

25,238 棵树中，26 棵是地图记录，其余为程序补植。车辆、行人和灯光秀为模拟，不代表实况。车辆与人物沿用上游 Tripo 生成素材，CC BY 4.0；详见 `ASSETS.md`。树、立面与细节为程序示意。

## 重新获取地图

上游 Overpass 接口可用时：

```powershell
npm run data
```

本次 Overpass 不稳定，使用官方 OSM Map API 分 4 个小块获取并按 ID 合并：

```powershell
python -m pip install requests
python tools/fetch-osm-xml.py
npm run data:build
```

下载器会复用 `data/raw/tile-*.osm` 快照缓存。更新数据前请另存或移除这些缓存。范围真源是 `tools/area.mjs`；修改范围后需重新下载。原始下载被 Git 忽略，生成的 `public/city.json` 已随项目提供。派生城市数据遵循 ODbL，署名 © OpenStreetMap contributors。

## 项目边界

本次交付是福田浏览器漫游首版，未覆盖深圳全市，也未制作深圳 Blender 成片。上游的 `shots/`、Blender 导出与录制工具保留作参考，仍含曼哈顿镜头和流程；没有宣称这些工具已适配深圳或完成渲染验证。在线静态版不提供本机 ffmpeg 录制服务。

上游原始说明保存在 `docs/upstream-README.md`。本版本的主要新增代码为 `src/explorer.js`、`src/shenzhen-landmarks.js` 和 `src/shenzhen.css`。
