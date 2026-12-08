import 'package:chaekolle/config.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('비어 있으면 크롬은 localhost, 에뮬레이터는 10.0.2.2', () {
    expect(resolveApiUrl('', isWeb: true), 'http://localhost:8000');
    expect(resolveApiUrl('', isWeb: false), 'http://10.0.2.2:8000');
  });

  test('크롬에서 10.0.2.2 는 localhost 로 바꾸고, 배포 주소는 끝의 / 만 뗀다', () {
    expect(resolveApiUrl('http://10.0.2.2:8000', isWeb: true), 'http://localhost:8000');
    expect(resolveApiUrl('https://chaekolle-api.vercel.app/', isWeb: false), 'https://chaekolle-api.vercel.app');
  });
}
