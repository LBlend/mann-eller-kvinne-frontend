# Changelog

## [4.1.1](https://github.com/LBlend/mann-eller-kvinne-frontend/compare/4.1.0...4.1.1) (2026-12-22)


### Bug Fixes

* update vulnerable deps ([23681a6](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/23681a6cf187b34f29ca0a664d91a41a6ca2af32))

## [4.1.0](https://github.com/LBlend/mann-eller-kvinne-frontend/compare/4.0.0...4.1.0) (2026-11-06)


### Features

* read API URL when the container starts ([93e4a6f](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/93e4a6f8332995568a1b858bf45c8b0e1e250423))


### Bug Fixes

* declare correct MIMe type for the favicon ([4b689e6](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/4b689e66afe8e88ce4c3aa48c078226538680358))
* handle non-200 http responses ([111d052](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/111d052ab520c96a2c2b6a0d03e18ea47af21aac))
* ignore responses to outdated requests ([4fbb6ef](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/4fbb6ef04f52f5b65e0ab24247795163aa933b75))
* keep .env, .git and build files out of the docker build ([7f12b1e](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/7f12b1e0933ce45021f898ddc83145d06b91648e))
* reset colors in an effect instead of during render ([a1b8d81](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/a1b8d81c3531fcfdc0b0efef66c809dfe5e88fab))
* serve the built site with nginx instead of vite preview ([927eb83](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/927eb838b451bdd9bfa4c3fa39f6d5d60fc16992))
* show errors instead of the previous prediction ([53a3b52](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/53a3b52f3dbaab2abe73bf901f1bb233470ec061))
* show loading indicator on prediction ([46ecea4](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/46ecea40e955def3a9893de4f4a289d5d193a29e))
* treat whitespace-only text as empty ([2ac80e3](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/2ac80e38df9828d92ad613babbb18ea24fdf74f9))
* typo ([995db16](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/995db16b52ae8f563f042160a8079931cdcfbf3b))
* upgrade all dependencies to their latest versions ([32b6f71](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/32b6f71b86c2a5ce3a6b70c1d5bbfb0d64be3696))


### Performance Improvements

* cache hashed assets and always revalidate index.html ([ce4564c](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/ce4564c243f1031a9623443100ded1ee861efc55))
* replace react spinner with CSS spinner ([86fedf6](https://github.com/LBlend/mann-eller-kvinne-frontend/commit/86fedf67aec3343ac8e5a7ce3c6a0bf368ac8893))
