export interface WebGLCapabilitiesProfile {
  supported: boolean;
  isSoftwareGl: boolean;
}

let cachedProfile: WebGLCapabilitiesProfile | null = null;

export function detectWebGLProfile(): WebGLCapabilitiesProfile {
  if (cachedProfile) return cachedProfile;
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      cachedProfile = { supported: false, isSoftwareGl: false };
      return cachedProfile;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) || '');
    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);

    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedProfile = { supported: true, isSoftwareGl };
    return cachedProfile;
  } catch {
    cachedProfile = { supported: false, isSoftwareGl: false };
    return cachedProfile;
  }
}
