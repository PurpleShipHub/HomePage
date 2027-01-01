/**
 * 스토어에 공개된 앱 버전 (모든 페이지·언어가 이 파일만 읽습니다)
 *
 * 새 버전이 스토어에 공개되면 해당 앱의 한 줄만 고치면 됩니다.
 * - ios: App Store 공개 버전, android: Google Play 공개 버전. 출시하지 않은 플랫폼은 적지 않습니다.
 * - 심사 중인 버전은 적지 않습니다.
 * - 두 버전이 같으면 "v1.0.6 · iOS · Android", 다르면 "iOS v3.0.91 · Android v3.0.92"로 표시됩니다.
 *
 * index.html의 [data-app-version]과 #stageVersion에 적힌 문구는 JS가 꺼졌을 때만 보이는 기본값입니다.
 */
window.PurpleshipAppVersions = {
  squadron: { ios: '1.0.6', android: '1.0.6' },
  mural: { ios: '1.0.0', android: '1.0.0' },
  movit: { ios: '3.0.92', android: '3.0.92' },
  stampit: { ios: '1.0.17', android: '1.0.17' },
  lifecodex: { android: '0.1.9' },
  imrich: { android: '1.0.2' }
};
