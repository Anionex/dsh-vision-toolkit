# Changelog

All notable user-facing changes to DSH Vision Toolkit are documented in this file. The project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses semantic version tags.

## [Unreleased]

## [0.1.56] - 2026-12-19

### Compatibility

- Allow newer DSH releases, including prereleases, without waiting for a plugin update. Verified on DSH `0.3.0-rc.4`.
- 允许安装到后续 DSH 版本（含预发布版），无需等待插件逐版更新。已验证 DSH `0.3.0-rc.4`。

## [0.1.55] - 2026-12-15

### Compatibility

- Support DSH `0.3.0-rc.2` in the compatibility declaration and DSH peer ranges. Verify installation and tool calls on Linux and Windows.
- 兼容性声明和宿主依赖范围新增对 DSH `0.3.0-rc.2` 的支持，已在 Linux 和 Windows 上验证安装及工具调用。

## [0.1.54] - 2026-11-29

### Compatibility

- Support DSH `0.2.2-rc.5` and `0.2.3-alpha.3` in the compatibility declaration and DSH peer ranges. Support the hosts' React 18 and React 19 web runtimes.
- 兼容性声明及 DSH peer 范围支持 `0.2.2-rc.5` 和 `0.2.3-alpha.3`，支持宿主的 React 18 和 React 19 Web 运行时。

## [0.1.53] - 2026-11-21

### Added

- Let Windows users opt in to private storage for read-only workspaces. When the workspace cannot be written, Vision Toolkit uses the current user's local app data, with separate storage per workspace and Windows permission checks. The setting is off by default (#169).
- Windows 用户可选择为只读工作区启用私有存储。工作区不可写时，视觉工具会在当前用户的本地应用数据目录中按工作区隔离保存，并校验 Windows 目录权限。默认关闭（#169）。

## [0.1.52] - 2026-11-21

### Compatibility

- Support DSH `0.2.2-rc.3` in the compatibility declaration and all DSH peer ranges. Retain earlier supported releases and verify rc.3 Profile acceptance on Linux and Windows.
- 兼容性声明及全部 DSH peer 范围明确支持 `0.2.2-rc.3`，保留此前支持版本，并在 Linux 和 Windows 验收 rc.3 Profile。

## [0.1.51] - 2026-11-13

### Compatibility

- Support exact DSH `0.2.2-rc.2` in compatibility metadata and all DSH peer ranges, with mandatory Linux and Windows Profile acceptance. Preserve earlier supported releases.
- 兼容性元数据及全部 DSH peer 范围明确支持 `0.2.2-rc.2`，通过 Linux、Windows 必跑的 Profile 验收，保留此前支持版本。

## [0.1.50] - 2026-11-12

### Compatibility

- Support exact DSH `0.2.2-rc.1` with mandatory Linux and Windows Profile acceptance, preserving earlier supported releases.
- 明确支持 DSH `0.2.2-rc.1`，通过 Linux、Windows 必跑的 Profile 验收，保留此前支持版本。

### Fixed

- Save settings and read paste policies through Desktop's authenticated request forwarding while retaining foreign-origin rejection and refusing CORS preflight.
- 修复 Desktop 请求转发后的设置保存与粘贴策略读取，保留外站来源拦截及 CORS 预检拒绝。
- Use Python 3.11–3.14 for managed dependency wheels; skip newer system interpreters and fall back to bundled Python 3.13.15. Explain unsupported explicit overrides and preserve external runtime behavior and dependency pins.
- 托管依赖使用 Python 3.11–3.14，跳过更新的系统解释器并回退到内置 Python 3.13.15；明确提示不支持的手动覆盖，保留外部运行时行为及依赖固定版本。
- Explain rate-limit recovery and document local Ollama credentials and Profile patch configuration in English and Chinese.
- 补充限流恢复提示，以及本地 Ollama 凭据、Profile patch 配置的中英文文档。

## [0.1.49] - 2026-11-07

### Compatibility

- Support exact DSH `0.2.1-rc.5` across all DSH peers and compatibility metadata, with mandatory real-Profile acceptance on Linux and Windows. Preserve earlier supported releases.
- 所有 DSH peer 与兼容性元数据明确支持 `0.2.1-rc.5`，并增加 Linux、Windows 必跑的真实 Profile 验收，保留此前支持版本。

### Fixed

- Prepare Python in the background without blocking Profile startup. Keep the Skill available on the first turn, wait for readiness at tool execution, and cancel preparation on unload or replacement. Settings remain available after setup failures.
- 后台准备 Python，不阻塞 Profile 启动；首轮即可使用 Skill，工具执行时等待准备完成，卸载或替换配置时取消准备；准备失败后仍可通过设置修复。
- Pin the documented official PyPI fallback instead of inheriting a user-configured mirror.
- 明确固定文档约定的官方 PyPI 备用源，避免被用户环境中的镜像覆盖。
- Resolve models outside an image-input variant's scope without failing the provider picker, and preserve native image handling when such a route is used.
- 修复图片输入变体解析范围外的模型时导致提供商列表加载失败的问题，并在使用该路由时保留原生图片处理。

## [0.1.48] - 2026-10-26

### Compatibility

- Add exact DSH `0.2.1-rc.3` peer and compatibility declarations, with a required real-Profile CI lane. Keep earlier supported releases and do not admit untested future prereleases.
- 增加 DSH `0.2.1-rc.3` 的确切 peer 与兼容声明及必跑的真实 Profile CI 验收。保留已支持版本，不放行未经验证的未来预发布版。

### Fixed

- Scope image-input bridge prompts to the converted image blocks rather than asserting that the assistant is globally text-only. Preserve native-image routing, image evidence safety rules, and the original conversation messages.
- 将图片输入桥接提示限定于当前转换的图片块，不再宣称助手全局只能接收文本。原生视觉路由、图片证据安全规则和原始会话消息保持不变。

## [0.1.47] - 2026-10-18

### Compatibility

- Support DSH `0.2.1-rc.2`. Headless profiles resolve vision credentials through the host launch environment when the interactive credential service is disabled; interactive credentials remain authoritative.
- 支持 DSH `0.2.1-rc.2`。Headless 禁用交互式凭据服务时从宿主启动环境读取视觉凭据；交互模式仍以凭据服务为准。

### Fixed

- Added actionable writable-session-workspace guidance for permission-denied or read-only workspace-local storage creation. Documented the Windows writable-workspace requirement; storage isolation, the lack of automatic fallback, and the Windows shared-storage ACL restriction remain unchanged (partial follow-up to #169).
- 工作区内存储因权限或只读文件系统无法创建时，错误会提示改用可写会话工作区；补充 Windows 的可写工作区要求。存储隔离、不自动回退以及 Windows 共享存储的 ACL 限制均保持不变（#169 的部分改进）。
- Preserve elapsed upstream time when subprocess startup/collection rejects, including abort paths. Clarify that `timeoutMs` gives queue waiting and execution separate budgets, and that execution covers all upstream attempts and retries. The default timeout and runtime deadline behavior are unchanged (partial diagnostics/documentation follow-up to #166).
- 上游子进程启动或结果收集被拒绝时（包括中止路径）保留已用耗时。明确 `timeoutMs` 分别约束排队与执行，执行预算涵盖所有上游尝试和重试；默认超时和运行时截止行为保持不变（#166 的部分诊断与文档改进）。

## [0.1.46] - 2026-10-01

### Compatibility

- Verified DSH `0.2.0-rc.2` using an isolated, hoisted tarball Profile, actual visual-tool calls, and Web Settings. Add an exact peer/compatibility declaration and a required CI Profile lane for this release. The fixture explicitly selects its OpenAI-compatible protocol after the host's default provider protocol changed.
- 已通过 DSH `0.2.0-rc.2` 隔离压缩包 Profile、真实视觉工具调用及 Web 设置验收；增加确切兼容声明及 CI 验收矩阵。官方默认协议变更后，测试 fixture 显式选择原有 OpenAI 协议。核实时官方尚无正式稳定版。

### Added

- Added an explicit OpenAI Responses protocol for custom vision providers. An optional, constrained `reasoningEffort` is forwarded only for Responses requests, exposed conditionally in bilingual Settings, and included in both live-Session and durable evidence cache identities. Existing OpenAI configurations remain on Chat Completions and omit effort by default.

- Added hardened `provider.headers` for non-secret deployment metadata and `provider.sessionHeaders` for gateways such as OpenCode Zen that require per-session routing. Session values are process-keyed HMAC identifiers that never expose raw Session ids or workspace paths; configured headers are bounded, conflict-checked, error-redacted, cache-isolated, restricted to the provider origin/base path, and shared by both requests in a connection-and-model health operation. The manifest-verified vendored snapshot remains unchanged ([#144](https://github.com/Anionex/dsh-vision-toolkit/issues/144)).

### Fixed

- Restored startup and live Settings on DSH 0.1.7, whose Config projection replaced the old `settings.register/get/watch` API. The plugin now uses the host's matching Schema form, unwraps live configuration values for runtime use, and follows Settings document updates. Earlier DSH versions continue using their registration API.
- Vision API subprocesses now try IPv4 addresses before IPv6 when both are returned by DNS. This avoids exhausting the connection timeout on unusable fake IPv6 addresses in TUN proxies while preserving IPv6-only endpoints.
- Stopped the image-input variant route from crashing on request messages that carry no `source`. The variant read `message.source.kind` while assembling the evidence pass, but the official `createUserMessage()` helper writes no `source` at runtime (its published type still declares one as required), so a plugin that built a programmatic `ctx.llm.stream()` call on a `vision-toolkit-*` route — the usual summarize, title, or classify pattern (`@modusensus/dsh-mneme` ≤ 0.8.1 did exactly this) — failed with `TypeError: Cannot read properties of undefined (reading 'kind')`, which the host surfaced only as a generic `UNKNOWN` failure chunk. A user message without provenance is now treated as a user turn, and assistant history without provenance is skipped instead of throwing; messages that do carry a source behave exactly as before.

### Documentation

- Documented `/responses` endpoint composition, common and provider-specific effort values, possible token/latency/cost effects, and the need to review provider data-retention policy even though requests send `store: false`.

## [0.1.45] - 2026-09-14

### Fixed

- Restored native model reasoning on image-input variant routes. The host hands the provider-native replay metadata — thinking signatures, native effort binding, response ids — only to the adapter instance that owns both the historical and the target provider, so a Session running on a variant route lost it for its entire history: turns produced by the original route were withheld, and turns produced by the variant were stripped again by the delegated call. An upstream that needs that metadata to keep thinking (pi-ai's adaptive-thinking and signed-reasoning paths) then answered with no reasoning block at all while still being asked for the configured `reasoningEffort`, without an error and without a log line. The variant now re-reads the withheld metadata from the durable Session transcript by message id and presents only the delegated copy under the upstream route, so the Session log keeps the route the user selected.

## [0.1.44] - 2026-09-10

### Fixed

- Kept pasted-image drafts working on DSH 0.1.5, which renamed the composer's draft snapshot field from `imageIds` to `attachmentIds`. The plugin now reads the new name and keeps the old one only as a fallback, so the post-replay probe no longer throws on an undefined list.
- Restored Skill re-exposure after resuming a Session on DSH 0.1.5. The PTC sub-dispatch Session event was renamed from `tool/code-dispatch` to `tool/ptc-dispatch`; both names are now accepted, because Sessions written by earlier releases still carry the old one.
- Refreshed the Settings snapshot when a credential changes. The client subscribed to `credentials/updated`, which is not a forwarded Host event and therefore never fired; the real name is `credentials/reference-updated`.

### Changed

- Moved the dependency family to DSH `0.1.5-rc.1` and removed `@deepseek-ai/dsh-client-runtime`, which stopped publishing at `0.1.1-rc.2`. The client's type-only imports now follow the packages that own those contracts in 0.1.5 (`Context` from `@deepseek-ai/cordis`, `ToolCallBlock` from `@deepseek-ai/dsh-client-ui-conversation/client`), so a stale local copy can no longer stand in for the real host API.
- Peer ranges now name each supported DSH release line explicitly. A single range such as `>=0.1.0-rc.8 <0.2.0` does not match `0.1.5-rc.1` under strict semver prerelease rules, so a user on 0.1.5 had an unsatisfied peer and pnpm — which auto-installs peers by default — silently materialized a stale older copy next to the real host.
- `dsh.client.inject` now lists the packages that actually serve this plugin's browser half instead of the retired `dsh-client-runtime` name.
- Declared exact compatibility for the official DSH release window `0.1.5-alpha.1`, `0.1.5-alpha.2`, and `0.1.5-rc.1`, each verified by a clean Profile install, boot, and host-route acceptance.

## [0.1.43] - 2026-09-08

### Changed

- Declared exact compatibility for the official DSH release window `0.1.2-rc.1`, `0.1.3-alpha.1`, and `0.1.3-alpha.2` under `dsh.compatibility.dshReleases`, so the DSH STORE Catalog can read a per-release verdict instead of `unknown`.
- Verified DSH `0.1.3-alpha.2` with a clean disposable Headless Profile install, boot, visual-tool execution, and uninstall acceptance.
- Recorded DSH `0.1.3-alpha.1` as `unknown`: the official GitHub release has no npm artifact, so there is no installable build to accept.

## [0.1.42] - 2026-09-05

### Changed

- Declared exact compatibility with DSH `0.1.2-rc.1` after clean Headless Profile install, startup, visual-tool execution, disable/re-enable, and uninstall acceptance.

### Fixed

- Kept Agent-scoped visual-tool exposure working on DSH `0.1.2` prereleases by reading Session history through the public `snapshotEvents()` API when available.

## [0.1.40] - 2026-08-31

### Fixed

- Stopped importing the `settingsNamespace` export from `@deepseek-ai/dsh-settings`, which dsh 0.1.2-alpha removed; the plugin now inlines the namespace check, so the profile no longer fails to boot on the alpha channel.
- Retained configured shared-storage roots in a plugin-owned `storage-domain` sidecar, so persisted pasted-image and artifact paths remain readable after read-only Settings changes and Profile restarts.

## [0.1.39] - 2026-08-25

### Fixed

- Retried transient Windows `EBUSY`/`EPERM`/`EACCES` failures when deleting or replacing managed and bundled-Python runtime directories, so antivirus real-time scans no longer make first-run environment preparation report "运行环境尚未就绪".
- Kept the primary runtime preparation error visible when best-effort cleanup also fails: staging, quarantine, bundled-Python staging, and lock cleanup now log a warning instead of masking the real failure.

## [0.1.38] - 2026-08-20

### Fixed

- Persisted the final model-visible image evidence across DSH Profile restarts, so historical images no longer consume vision quota again or change the main model's cached conversation prefix.
- Preserved both successful descriptions and `[vision unavailable: ...]` results byte-for-byte; only requests that fail before producing any model-visible result are retried.
- Bound persisted evidence to the Session lifecycle, attachment, focus prompt, credential, and output-affecting runtime settings to prevent replay across incompatible configurations.

## [0.1.37] - 2026-08-20

### Added

- Added a bilingual, screenshot-based AIHubMix guide covering signup through the Inferera entry, API key creation, free Gemini 3.7 Flash model selection, exact Vision Toolkit settings, and troubleshooting.

### Changed

- Replaced the Groq tutorial link in Vision Settings with the AIHubMix guide and select the matching English or Chinese page from the configured vision-output language.
- Updated the English and Chinese READMEs to use the Inferera signup entry and feature the AIHubMix guide.

## [0.1.36] - 2026-08-20

### Added

- The bundled standalone Python now downloads from the domestic mirror (Tencent Cloud COS, `dsh-vision-python-bootstrap-1317715800.cos.ap-guangzhou.myqcloud.com`) first and falls back to the GitHub release when the mirror is unreachable, so users in China no longer need GitHub connectivity for the first-run Python bootstrap. The pinned `assets/python-bootstrap.json` gained an optional `mirrorBaseUrl`, and all eight platform archives are hosted on the mirror. The locked runtime dependencies (Pillow, NumPy, vtracer) are installed from the Tencent Cloud PyPI mirror (`mirrors.cloud.tencent.com/pypi/simple`) first and fall back to the official PyPI index.

## [0.1.35] - 2026-08-19

### Changed

- Made the fast restore mode trigger more sensitive: a floating "快速还原为 HTML" / "快速生成" / "quick restore" control visible in the reference image now counts as a speed signal.

## [0.1.34] - 2026-08-19

### Changed

- **Transparent variant routing is now on by default**: `imageInputVariants.hidden` defaults to `true`, so image-input variant routes keep the original provider and model display names and the model selector shows one entry per model out of the box. Users who prefer the explicit `(Vision Toolkit)` entries can disable the “透明变体路由” setting (advanced settings → image input) to restore the previous behavior.

## [0.1.33] - 2026-08-19

### Added

- **Transparent variant routing** (`imageInputVariants.hidden`, off by default): image-input variant routes keep the original provider/model display names, and the browser hides the upstream text-only twins so the model selector shows one entry per model. Pasted images, image history, and the built-in `read_image` tool keep working on text-only models; opening the selector no longer flashes a duplicate group because hiding is synchronous DOM reconciliation. Disabling the setting restores the explicit `(Vision Toolkit)` entries.
- Settings UI: “透明变体路由” checkbox under advanced settings → image input, with bilingual copy.

### Changed

- Lowered the built-in free vision service daily quota to 100 requests.

### Fixed

- Toggling transparent routing is display-only: it no longer rebuilds or re-verifies the vision runtime.
- The browser display-config cache is invalidated on Settings saves, and an in-flight response can no longer repopulate it with a stale flag.
- Restoring upstream model entries after transparent routing is disabled, and guarding the selector integrator against duplicate installs.

## [0.1.32] - 2026-08-18

### Fixed

- Fixed the compressed-image cache silently missing on Windows when cache file paths exceeded the 260-character `MAX_PATH` limit; cache keys now use shorter 64-bit digests and are versioned as `v2`, so old oversized entries are pruned automatically.
- Made the portable package verification and the test suite Windows-compatible, including `npm.cmd` invocation, path-separator handling, Python bootstrap fixture layout, a profile E2E prompt that avoids newline-carrying argv, and restart-helper test skips where automatic restart is intentionally unavailable.
- Routed Windows `pnpm` batch shims through `cmd.exe` so plugin updates work when the harness resolves `pnpm` to a `pnpm.CMD` path.
- Added a Windows CI job that runs the portable-package build, tests, and verification on `windows-latest`.
- Fixed an intermittent `NO_ADAPTER` failure on image-input variant routes (`vision-toolkit-<provider>`) after adapter re-registration, model switches, or hot reload: wrappers now survive transient registry gaps, are re-registered when the live registry drops them, and self-heal on a periodic sweep.

## [0.1.31] - 2026-08-18

### Changed

- Renamed the bundled Skill from `vision-tools` to `vision-skills`, so the model-facing name describes the capability instead of the underlying tools. Sessions created before the rename still restore activation from legacy `vision-tools` history; new sessions invoke `/vision-skills`.

## [0.1.30] - 2026-08-17

### Changed

- Raised the default vision operation timeout from 15 seconds to 30 seconds for both semaphore queueing and tool execution.
- Removed the practical global ceiling on the built-in free vision service (raised from 5,000 to 1,000,000,000 requests per UTC day) while keeping the per-client daily and burst quotas.

## [0.1.29] - 2026-08-17

### Added

- **Install and use with zero Python setup.** When no system Python 3.11+ is available, the plugin downloads a pinned, sha256-verified standalone Python 3.13 build (about 35 MB) on first use and prepares its isolated runtime with it, so new users no longer need to install Python first. A system Python or an explicit `runtime.python` override still takes precedence, and a committed manifest plus `scripts/python-bootstrap.mjs` keeps the pinned build auditable and updatable.

### Fixed

- Keep the `vision_toolkit_activate` bootstrap callable until the end of the model step when the Skill and the bootstrap are invoked in parallel, preventing a race that surfaced as `unknown tool "vision_toolkit_activate"` while the Skill call was already activating the visual tools.
- Reword the `vision-tools` Skill description so screenshot-to-UI restoration reliably triggers visual-tool activation.

## [0.1.28] - 2026-08-17

### Fixed

- Treat HTTP 403 from `GET /models` as a warning instead of claiming the API key was rejected, because providers such as Groq can restrict the model-list endpoint while real multimodal requests still work. Settings now notes that this warning can be ignored when the real vision-model test reports success.

## [0.1.27] - 2026-08-17

### Added

- Automatically compress input images above `maxImageBytes` (4 MiB default) or `maxImagePixels`, preferring lossless PNG/WebP/GIF re-encodes before lossy quality reduction and, as a last resort, downscaling.
- Accept pasted images up to 20 MiB and compress them on first tool use instead of rejecting anything above `maxImageBytes`.
- Persist compressed copies in a versioned, hash-verified workspace cache so repeated calls reuse the same compressed image.
- Keep original display names on crop/trace/long-OCR/foreground/pixel-diff outputs and preserve EXIF/ICC metadata when re-encoding.

### Fixed

- Reject tampered or symlinked compressed-cache entries and prune stale or oversized cache files.
- Mark JPEG q95 as lossy and try true lossless PNG/WebP re-encodes first for every source format.

## [0.1.26] - 2026-08-17

### Docs

- Documented how and when to configure the Python 3.11+ `runtime.python` override with system interpreters, project-local virtual environments, and the Windows `py` launcher.
- Added reproducible `uv` setup, managed-versus-external dependency guidance, Profile health/model checks, and a `vision_glance` smoke-test workflow.
- Clarified automatic platform temporary-directory authorization, Windows `/tmp/...` mapping, extra `allowedDirs` roots, and ignored project-local `.venv/` directories.

## [0.1.25] - 2026-08-17

### Fixed

- Added the documented `VISION_SSL_VERIFY` escape hatch for trusted self-signed or MITM-proxied vision endpoints, forwarded it through the isolated DSH runtime, and kept TLS certificate verification enabled by default.
- Allowed `vision_toolkit_activate` to mount the visual tool schemas even when the model invokes the bootstrap before loading the `vision-tools` Skill, removing the activation deadlock while preserving Agent-scoped exposure.
- Authorized the platform temporary directory for visual inputs and mapped model-generated `/tmp/...` paths to `%TEMP%` or `%TMP%` on Windows, while retaining realpath fencing and model-visible path guidance.

## [0.1.24] - 2026-08-17

### Fixed

- Kept Vision Toolkit Settings panels, form fields, action buttons, and advanced runtime details within the available Web Settings modal width instead of forcing horizontal overflow and clipping the right column.

## [0.1.23] - 2026-08-17

### Added

- Settings now links to the Groq Qwen3.6-27B tutorial and shows a one-line manual update command with a copy button.

## [0.1.22] - 2026-08-17

### Docs

- Added a step-by-step Groq tutorial (English and 中文) for obtaining a free API key and using Qwen3.6-27B for image understanding, with screenshots and ready-to-run cURL/Python examples.

## [0.1.21] - 2026-08-17

### Changed

- Switched the built-in free vision service to Gemini 3.7 Flash by default; Qwen-compatible requests keep routing through Groq.
- Split grounding prompts by model family so Gemini and Qwen each use their native bounding-box coordinate order.

### Fixed

- Fixed Qwen detection boxes being swapped by prompting Qwen with `x0,y0,x1,y1` and Gemini with `y0,x0,y1,x1`.
- Return the standard non-retryable `rate_limit_exceeded` code when every upstream is cooling down, preventing the 15-second client deadline from hiding an immediate provider-capacity response as a timeout.

## [0.1.20] - 2026-08-17

### Changed

- Allocate Groq accounts through persistent active-request and cooldown state, preferring the least-active available account instead of hashing concurrent requests onto colliding keys.
- Give semaphore queueing and tool execution separate timeout budgets, so waiting for a session slot no longer consumes the 15-second vision inference deadline.

### Fixed

- Cool down rate-limited, unauthorized, and transiently failing Groq accounts before retrying another account, reducing repeated collisions and timeout cascades during concurrent visual grounding.
- Report queue time separately in runtime diagnostics and return an explicit queue-timeout message when the session concurrency gate itself is saturated.

## [0.1.19] - 2026-08-17

### Changed

- Raised the built-in public vision service output ceiling from 512 to 4,096 tokens, leaving enough room under Groq's free-tier token budget for image input while avoiding premature truncation of dense element inventories.

### Fixed

- Parse Qwen-family grounding coordinates as `x0,y0,x1,y1` while retaining Gemini-family `y0,x0,y1,x1` compatibility and an explicit override for custom providers.
- Reject incomplete bounding-box JSON instead of silently returning a misleading partial detection result, and avoid duplicating already-complete detect category instructions.

## [0.1.18] - 2026-08-16

### Changed

- Rebased the model-facing `vision-tools` Skill on the upstream `SKILL.md` and
  all five upstream playbooks, changing only native DSH tool invocation,
  Artifact/resource delivery, progressive exposure, and DSH runtime boundaries.
- Added an exact upstream Skill commit/hash manifest, a reviewable adapter
  patch, and repeatable sync/verification commands so future upstream updates
  fail closed when the adaptation no longer applies cleanly.
- Expanded the built-in free vision service capacity and provider pool to
  reduce peak-time exhaustion without changing the existing client safeguard.
- Replaced the built-in public compatibility key with the project URL while
  continuing to accept the legacy `api_key="free"` value for existing installs.
- Reduced the default vision operation timeout from 60 seconds to 15 seconds.

### Fixed

- Removed the stale single-image restriction from the public Groq vision proxy; one request can now forward up to five images in their original order.
- Returned sanitized Groq validation details and descriptive request-size errors instead of retrying non-retryable failures across every provider account.
- Returned explicit quota `429` responses immediately, including retry guidance, instead of retrying them until the client reported a timeout.

### Removed

- Removed the GitHub Pages workflow: the public project website is
  `agent-vision.anionex.me` and the repository has no Pages site enabled, so the
  job always failed at the Pages configuration step.

## [0.1.17] - 2026-08-16

### Changed

- Clarified in both READMEs that the visual-tool system, its division of responsibilities, and the `vision-tools` Skill are original work, and refreshed the bilingual pairing record.

## [0.1.16] - 2026-08-16

### Changed

- Allowed registry-installed Profiles to install plugin updates even when the running DSH Web process cannot safely restart itself; the Settings page now asks the user to restart DSH Web manually when needed.
- Clarified update status and confirmation text so installation and process restart are reported as separate steps.

## [0.1.15] - 2026-08-16

### Fixed

- Fixed the Settings runtime health check reporting a false artifact-directory failure when DSH Desktop starts from a read-only installation directory. The check now uses the prepared runtime home and validates output readiness independently from session-relative input directories.

## [0.1.14] - 2026-08-16

### Changed

- Switched the built-in free vision service from Cloudflare Workers AI Gemma 4 to Groq Qwen3.6 (`qwen/qwen3.6-27b`), with three server-side API keys rotated across requests and no change to the public OpenAI-compatible endpoint.
- Raised the shared Worker ceiling to 3,000 requests per UTC day and 60 requests per minute to match the combined request capacity of the three Groq free-tier accounts more closely, while keeping the per-client ceiling at 100 requests per day.

## [0.1.13] - 2026-08-16

### Added

- Added `fullPage=true` to `vision_html_screenshot`; the Chrome DevTools Protocol path preserves the requested layout viewport, captures the complete document, and reports `pageHeight` in CSS pixels while leaving fixed-viewport captures unchanged.
- Added a **Plugin updates** Settings card that checks the configured npm registry, installs an explicitly confirmed release into the current registry-backed DSH profile, verifies it, and can restart an explicitly opted-in fixed-port POSIX DSH Web process through an independent readiness/rollback helper. Token-owned cross-process locking, pre-update manifest/lockfile backups, bounded rollback commands, and exact-version recovery protect the Profile across failed installs and restart handoff. Local/workspace/git/URL and otherwise unsafe-to-replace installs remain read-only; Windows, dynamic-port, and manager-owned processes keep restart ownership outside the plugin.

### Fixed

- Fixed managed runtime creation failing with exit status 101 when the Microsoft Store Python is used on Windows: the venv is now created with `--without-pip`, the staged `pyvenv.cfg` `home`/`executable` are rewritten to the app execution alias directory, and pip is bootstrapped explicitly.

## [0.1.12] - 2026-08-16

### Fixed

- Kept persisted v0.1.10 Moondream free-provider settings on the built-in `api_key="free"` path after upgrading, so existing installations do not require a DSH Credential.
- Aligned direct `point` and `detect` task coordinates with the toolkit's 0-1000 grid and rejected malformed structured locations instead of returning false-success responses.

## [0.1.11] - 2026-08-16

### Changed

- Raised the built-in free vision service limits from 30 to 100 requests per client per UTC day, from 120 to 400 requests globally per UTC day, and from 6 to 20 requests per 60 seconds.
- Switched the built-in free vision backend from Moondream 3.1 to Cloudflare Workers AI Gemma 4 (`@cf/google/gemma-4-26b-a4b-it`) while keeping the public OpenAI-compatible endpoint unchanged.

## [0.1.10] - 2026-08-16

### Added

- Added a built-in free Moondream vision provider at `https://vision.anionex.me/v1`, using the OpenAI Chat Completions protocol with `api_key="free"`. Fresh installations can use remote vision tools without configuring a DSH Credential.
- Added an OpenAI-compatible Cloudflare Worker proxy for the bundled service, including bounded image validation, daily and burst quotas, and explicit rate-limit responses.

### Changed

- Changed the default provider to `moondream-3.1` with a 4 MiB per-image limit and a 20,000,000-pixel per-image limit.
- Kept custom OpenAI-compatible and Anthropic providers supported; changing the endpoint, model, or protocol unlocks the API key field and restores normal DSH Credential handling.

### Fixed

- Prevented browser-side or same-origin credential writes from storing a user key under the read-only built-in free provider reference.
- Aligned automatic image-input descriptions with the pinned upstream focus-hint contract: the bridge now derives intent from the current user request or latest assistant paragraph, ignores injected context prefixes, and keys cached evidence by that focus prompt.
- Made shared attachment reads bounded and cancellation-safe so queued descriptions can stop without aborting another consumer that is still using the same image read.

## [0.1.9] - 2026-08-16

### Added

- Added an explicit **Test vision model** Settings action that sends a bundled diagnostic image through the same multimodal runtime path as `vision_glance`, so a successful `/models` response can no longer be mistaken for proof that the configured model and upstream account can process images.

### Changed

- Renamed the lightweight Settings probe to **Test API connection**, made its copy explicit that it only calls `GET /models`, and added a dedicated verified/not-tested/failed Tag to the real vision-model result.

## [0.1.8] - 2026-08-16

### Added

- Pasting an image with a plain text-only model now works like a multimodal model with zero manual steps: the browser integration asks the host with the exact model route, the host answers an auto-switch instruction when the image-input variant exists, and the client switches the session by itself and replays the paste into the composer's native intake (thumbnail, limits, keyboard). A failed switch or an environment that cannot replay clipboard bytes degrades to the paste-to-path takeover with the same files; `imageInputVariants.autoSwitch` (default `true`) turns the auto-switch off.
- Text-only model routes now get `(Vision Toolkit)` image-input variants in the model selector. Selecting a variant keeps the native paste and attachment flow — composer thumbnail and durable session image — and the plugin rewrites image blocks into Vision Toolkit descriptions only on the wire to the model. Variants are registered automatically for every model the host declares text-only and can be disabled or restricted via `imageInputVariants`.
- The browser paste interception now asks the host before taking a paste over: pastes stay native for image-capable models (including the variants) and are converted to workspace paths only for models the host confirms text-only.

## [0.1.7] - 2026-08-15

### Added

- Added a write-only API key field to Web Settings so users can configure online vision without opening the credential file; saved values are never returned to the browser.

### Changed

- Moved the credential reference name into Advanced settings and protected browser credential writes with same-origin, Settings revision, and active-reference checks.

## [0.1.6] - 2026-08-14

### Added

- Added native Anthropic Messages transport with configurable thinking behavior, provider-compatible User-Agent overrides, and matching Web Settings controls.

### Changed

- Restored the user-first Web Settings hierarchy: required provider fields appear first, advanced compatibility and runtime controls are collapsed, and plugin identity, versions, and runtime generation are shown in the footer.
- Replaced internal-facing Settings, health, tool-card, and artifact labels with concise English and Simplified Chinese user copy.

### Fixed

- Keep the DSH Credential, endpoint, protocol, thinking mode, and User-Agent authoritative when the pinned upstream runs beside ignored `.env` files.
- Use Anthropic authentication headers for explicit `/models` connection tests and retry overloaded Anthropic responses with bounded `Retry-After` handling.

## [0.1.5] - 2026-08-14

### Added

- Pasted clipboard images are copied into the active workspace and represented as stable input references, with per-image progress, retry-safe serialization, and removal controls.

### Changed

- Development builds and tests resolve the published DSH `0.1.0-rc.6` package set directly instead of depending on a neighboring Harness checkout.

### Fixed

- Accept low-share `vision_dominant_colors` palette and candidate rows whose histogram bar is empty.
- Use Harness design tokens for every Vision Toolkit surface color, including preview checkerboards, download actions, status indicators, alerts, fields, and pasted-image chips, so light and dark themes remain readable without light-only fallback colors.
- Require the compatible DSH `0.1.0-rc.6` release line so package managers cannot select the broken `dsh-client-runtime@0.0.1-rc.1` release through the `latest` dist-tag.
- Use the published `@deepseek-ai/dsh-client-ui-input-trigger` package while retaining runtime registration compatibility with the earlier `ctx.slash` service alias.
- Publish only rescoped `@deepseek-ai/cordis` imports and declare every directly consumed DSH host/client peer.
- Pin NumPy to the newest release that still supports the documented Python 3.11 minimum, so managed runtime preparation works on Python 3.11.

## [0.1.4] - 2026-08-14

### Changed

- Package metadata (`repository`, `bugs`) points at the public `Anionex/dsh-vision-toolkit` repository; the portable verification gate tracks the current version.

## [0.1.3] - 2026-08-14

### Added

- Web pasted-image degradation (`degradePastedImages`, default off): when the session model cannot accept images, pasted images are saved into the session workspace (`.dsh-vision-toolkit/pastes/`) and handed to the model as file paths, so the agent reads them through the visual tools with a visible tool workflow. Native vision models are preferred and never take this path.

### Fixed

- Upstream `vision_client.py` sends a stable `User-Agent`, avoiding HTTP 403 responses from gateways that reject the urllib default agent; the vendored manifest hash records the patched file.
- Peer dependency ranges were widened for the published prerelease packages. Version 0.1.5 supersedes those ranges because SemVer does not admit the `0.1.0-rc.*` line through a comparator starting at `0.0.1-rc.1`.

## [0.1.2] - 2026-08-11

### Changed

- Repositioned the README, landing page, hero, social preview, package metadata, and About copy around the product's exact role as the native DeepSeek Harness integration for `agent-vision-toolkit`.
- Added direct, prominent links to the upstream repository and first-party project website.
- Added optimized official upstream reference images for infographic restoration, sketch-to-UI restoration, image Q&A, and screenshot-guided debugging, with exact commit provenance and explicit separation from DSH-native proof.
- Set the package homepage to the first-party `agent-vision-toolkit` website and expanded discovery keywords for text-only agents, Agent Skills, and vision-language models.

## [0.1.1] - 2026-08-11

### Changed

- Replaced private-repository GitHub metadata badges with versioned static badges that remain truthful without unauthenticated repository access.
- Gated GitHub-hosted CI and Pages jobs to public repository visibility while keeping the workflows ready for a future visibility change.

### Fixed

- Package homepage and bilingual release guidance now point authenticated users to the private repository instead of an unavailable public Pages site.

## [0.1.0] - 2026-08-10

### Added

- Portable DeepSeek Harness Profile Bundle support for Web and Headless profiles, with committed runtime and client build artifacts.
- Five P0 tools: `vision_glance`, `vision_ground`, `vision_detect`, `vision_trace`, and `vision_crop`.
- Five P1 tools: `vision_pixel_diff`, `vision_long_screenshot_ocr`, `vision_extract_foreground`, `vision_dominant_colors`, and `vision_html_screenshot`.
- Agent-scoped progressive tool exposure through the bundled `vision-tools` Skill and one temporary activation bootstrap.
- Managed and exact external Python runtime modes backed by a pinned, manifest-verified `agent-vision-toolkit` snapshot.
- DSH Credentials integration, hard operation deadlines, cancellation propagation, per-session concurrency, bounded single-task glance reuse, metrics, and stable redacted errors.
- Workspace-fenced Artifact creation for images, SVG, Markdown, and JSON, including signed Web preview/download routes and local open-file fallback.
- Dedicated Web tool cards plus live Settings for configuration, health, connection testing, runtime preparation, and version inspection.
- Reproducible UI restoration acceptance workflow with committed `6.04%` initial and `0%` final pixel-difference evidence.
- Bilingual product, troubleshooting, requirements traceability, and UI restoration documentation.
- Dependency-free portable package CI, structured issue forms, contribution and security policies, support guidance, funding disclosure, project hero, and social-preview asset.

### Fixed

- Headless Chrome rendering now uses a disposable profile, `--use-mock-keychain`, and cleanup that avoids the user's daily Chrome profile and macOS login keychain.
- Failed or obsolete Settings candidates cannot replace the active runtime generation or stored usable configuration.
- SVG output validation fails closed on malformed, unsafe, or semantically invalid vtracer output.
- Runtime teardown cancels in-flight operations before removing Agent-scoped tools, the activation bootstrap, and the Skill.
- The Web client is published through the current nested `dsh.client` manifest and loader-compatible built artifact required by DSH snapshot0810.

[Unreleased]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.56...HEAD
[0.1.56]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.55...v0.1.56
[0.1.55]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.54...v0.1.55
[0.1.54]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.53...v0.1.54
[0.1.53]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.52...v0.1.53
[0.1.52]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.51...v0.1.52
[0.1.51]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.50...v0.1.51
[0.1.50]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.49...v0.1.50
[0.1.49]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.48...v0.1.49
[0.1.48]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.47...v0.1.48
[0.1.47]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.46...v0.1.47
[0.1.46]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.45...v0.1.46
[0.1.45]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.44...v0.1.45
[0.1.44]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.43...v0.1.44
[0.1.43]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.42...v0.1.43
[0.1.42]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.40...v0.1.42
[0.1.40]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.39...v0.1.40
[0.1.39]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.38...v0.1.39
[0.1.38]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.37...v0.1.38
[0.1.37]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.36...v0.1.37
[0.1.36]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.35...v0.1.36
[0.1.35]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.34...v0.1.35
[0.1.34]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.33...v0.1.34
[0.1.33]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.32...v0.1.33
[0.1.32]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.31...v0.1.32
[0.1.31]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.30...v0.1.31
[0.1.30]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.29...v0.1.30
[0.1.29]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.28...v0.1.29
[0.1.28]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.27...v0.1.28
[0.1.27]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.26...v0.1.27
[0.1.26]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.25...v0.1.26
[0.1.25]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.24...v0.1.25
[0.1.24]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.23...v0.1.24
[0.1.23]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.22...v0.1.23
[0.1.22]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.21...v0.1.22
[0.1.21]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.20...v0.1.21
[0.1.20]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.19...v0.1.20
[0.1.19]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.18...v0.1.19
[0.1.18]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.17...v0.1.18
[0.1.17]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.16...v0.1.17
[0.1.16]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.15...v0.1.16
[0.1.15]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.14...v0.1.15
[0.1.14]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.13...v0.1.14
[0.1.13]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.12...v0.1.13
[0.1.12]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.11...v0.1.12
[0.1.11]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.10...v0.1.11
[0.1.10]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.9...v0.1.10
[0.1.9]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.8...v0.1.9
[0.1.8]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/Anionex/dsh-vision-toolkit/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Anionex/dsh-vision-toolkit/releases/tag/v0.1.0
