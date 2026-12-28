import assert from 'node:assert/strict';
import test from 'node:test';
import { isSoftwareRenderer } from './webgl-support';

test('GPU ile çizen render donanım sayılır', () => {
  assert.equal(isSoftwareRenderer('ANGLE (Apple, ANGLE Metal Renderer: Apple M5, Unspecified Version)'), false);
  assert.equal(isSoftwareRenderer('ANGLE (NVIDIA, NVIDIA GeForce RTX 4070 Direct3D11 vs_5_0 ps_5_0, D3D11)'), false);
  assert.equal(isSoftwareRenderer('Mali-G78'), false);
});

test('Google ölçüm makinesinin SwiftShader imzası yazılım sayılır', () => {
  // Ölçülen gerçek değer: Chrome --use-angle=swiftshader (2026-12-24).
  assert.equal(isSoftwareRenderer('ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0) (0x0000C0DE)), SwiftShader driver)'), true);
  assert.equal(isSoftwareRenderer('Google SwiftShader'), true);
});

test('diğer yazılım render imzaları da yakalanır', () => {
  assert.equal(isSoftwareRenderer('Mesa/X.org, llvmpipe (LLVM 15.0.7, 256 bits)'), true);
  assert.equal(isSoftwareRenderer('Microsoft Basic Render Driver'), true);
  assert.equal(isSoftwareRenderer('Software Rasterizer'), true);
  assert.equal(isSoftwareRenderer('softpipe'), true);
});

test('render adı okunamadığında donanım varsayılır', () => {
  // WEBGL_debug_renderer_info bazı tarayıcılarda gizlilik ayarıyla kapalı; orada sahne kapatılmamalı.
  assert.equal(isSoftwareRenderer(''), false);
  assert.equal(isSoftwareRenderer(null), false);
  assert.equal(isSoftwareRenderer(undefined), false);
});
