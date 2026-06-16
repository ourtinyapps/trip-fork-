<p align="center"><img width="120" src="./src/public/favicon.png"></p>
<h2 align="center">Discoveroo</h2>

<div align="center">

[![Support](https://img.shields.io/badge/Support-30363D?style=for-the-badge&logo=GitHub-Sponsors)](https://ko-fi.com/ourtinyapps)
![Status](https://img.shields.io/badge/status-active-success?style=for-the-badge)
[![GitHub Issues](https://img.shields.io/github/issues/ourtinyapps/trip-fork-?style=for-the-badge&color=ededed)](https://github.com/ourtinyapps/trip-fork-/issues)

</div>

<div align="center">

![Discoveroo](./.github/screenshot.jpg)

</div>

## 📝 Table of Contents

- 📦 [About](#about)
- 🧭 [The travel lifecycle](#lifecycle)
- 🌱 [Getting Started](#getting_started)
- 📸 [Demo](#demo)
- 🙏 [Credits](#credits)

## 📦 About <a name = "about"></a>

**Discoveroo** is a self-hostable **travel companion** that follows your journey from the first spark of an idea all the way to the memories you keep afterwards.

**Core Features:**
- Map and manage points of interest (POIs) on interactive maps
- Plan multi-day trips with detailed itineraries
- Collaborate and share with travel companions

No telemetry. No tracking. No ads.

See the [📸 demo](#demo) to explore Discoveroo in action.

<br>

## 🧭 The travel lifecycle <a name = "lifecycle"></a>

Discoveroo is organised around the ten stages a trip moves through:

**Dream → Explore → Decide → Book → Prepare → Plan → Travel → Log → Remember → Reflect**

Today the map tracker and trip planner cover **Explore**, **Book**, **Prepare**, **Plan** and **Reflect**; the remaining stages are surfaced in the app as the lifecycle takes shape, with the post-trip **Remember** journal/canvas as the next focus.

<br>

## 🌱 Getting Started <a name = "getting_started"></a>

If you need help, feel free to open a [discussion](https://github.com/ourtinyapps/trip-fork-/discussions).

Deployment is designed to be simple using Docker.

### Option 1: Docker Compose (Recommended)

Use the `docker-compose.yml` file provided in this repository. Update the `image:` line to point at your own registry, then run:

```bash
docker-compose up -d
```

### Option 2: Docker Run

```bash
# Ensure you have the latest image
docker pull ghcr.io/ourtinyapps/trip-fork-:1

# Run the container
docker run -d -p 8080:8000 -v ./storage:/app/storage ghcr.io/ourtinyapps/trip-fork-:1
```

### Configuration

Refer to the [configuration documentation](https://ourtinyapps.github.io/trip-fork-/docs/getting-started/configuration) to set up OIDC authentication and other settings.

> [!TIP]
> See [Documentation](https://ourtinyapps.github.io/trip-fork-/docs/intro) to learn more.

<br>

## 📸 Demo <a name = "demo"></a>

<div align="center">

|         |         |
|:-------:|:-------:|
| ![](./.github/sc_map.jpg) | ![](./.github/sc_map_filters_list.jpg) |
| ![](./.github/sc_trip.jpg) | ![](./.github/sc_trips.jpg) |

</div>

<br>

## 🙏 Credits <a name = "credits"></a>

Discoveroo is built on top of the excellent open-source [TRIP](https://github.com/itskovacs/trip) project by [itskovacs](https://github.com/itskovacs). Huge thanks to the original author and contributors.

<br>

<div align="center">

Made with ❤️

<a href='https://ko-fi.com/ourtinyapps' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi1.png' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
</div>
