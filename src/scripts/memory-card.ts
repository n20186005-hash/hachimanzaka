type CardSizeKey = 'square' | 'postcard' | 'story';
type CardStyleKey = 'harbor' | 'snow' | 'brick';

interface CardSize {
  width: number;
  height: number;
  label: string;
}

interface CardState {
  size: CardSizeKey;
  style: CardStyleKey;
  title: string;
  date: string;
  zoom: number;
  offsetX: number;
  offsetY: number;
  image: HTMLImageElement | null;
  imageUrl: string | null;
}

const SIZES: Record<CardSizeKey, CardSize> = {
  square: { width: 1080, height: 1080, label: '1:1' },
  postcard: { width: 1200, height: 1776, label: 'ポストカード縦' },
  story: { width: 1080, height: 1920, label: '9:16' },
};

const root = document.querySelector<HTMLElement>('[data-memory-card-app]');

if (root) {
  const canvas = root.querySelector<HTMLCanvasElement>('#memory-card-canvas');
  const titleInput = root.querySelector<HTMLInputElement>('#card-title');
  const dateInput = root.querySelector<HTMLInputElement>('#card-date');
  const zoomInput = root.querySelector<HTMLInputElement>('#card-zoom');
  const zoomValue = root.querySelector<HTMLElement>('#zoom-value');
  const downloadButton = root.querySelector<HTMLButtonElement>('#download-card');
  const resetButton = root.querySelector<HTMLButtonElement>('#reset-position');
  const status = root.querySelector<HTMLElement>('#card-status');
  const fileInputs = root.querySelectorAll<HTMLInputElement>('input[type="file"][data-photo-input]');

  if (!canvas || !titleInput || !dateInput || !zoomInput || !downloadButton || !resetButton || !status) {
    throw new Error('記念カードの初期化に必要な要素が見つかりません。');
  }

  const context = canvas.getContext('2d', { alpha: false });
  if (!context) throw new Error('Canvasを利用できません。');

  const today = new Date();
  const defaultDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('.');

  const state: CardState = {
    size: 'postcard',
    style: 'harbor',
    title: '八幡坂',
    date: defaultDate,
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    image: null,
    imageUrl: null,
  };

  dateInput.value = defaultDate;

  const setStatus = (message: string, isError = false): void => {
    status.textContent = message;
    status.dataset.error = String(isError);
  };

  const roundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number): void => {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  };

  const drawCoverImage = (
    ctx: CanvasRenderingContext2D,
    image: HTMLImageElement,
    x: number,
    y: number,
    width: number,
    height: number,
  ): void => {
    const baseScale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const scale = baseScale * state.zoom;
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const drawX = x + (width - drawWidth) / 2 + state.offsetX * width;
    const drawY = y + (height - drawHeight) / 2 + state.offsetY * height;
    ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  };

  const fitFontSize = (
    ctx: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
    initialSize: number,
    minimumSize: number,
    weight = '600',
  ): number => {
    let size = initialSize;
    while (size > minimumSize) {
      ctx.font = `${weight} ${size}px "Yu Mincho", "Hiragino Mincho ProN", serif`;
      if (ctx.measureText(text).width <= maxWidth) return size;
      size -= 2;
    }
    return minimumSize;
  };

  const drawPlaceholder = (ctx: CanvasRenderingContext2D, width: number, height: number): void => {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#31515a');
    gradient.addColorStop(0.56, '#527f88');
    gradient.addColorStop(1, '#d9e7e7');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = Math.max(3, width * 0.004);
    for (let index = -2; index < 7; index += 1) {
      ctx.beginPath();
      ctx.moveTo(width * (0.08 + index * 0.12), height);
      ctx.lineTo(width * 0.52, height * 0.12);
      ctx.stroke();
    }
    ctx.restore();

    const circle = Math.min(width, height) * 0.09;
    ctx.beginPath();
    ctx.arc(width / 2, height * 0.43, circle, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,253,247,.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,253,247,.75)';
    ctx.lineWidth = Math.max(2, width * 0.0025);
    ctx.stroke();

    ctx.fillStyle = '#fffdf7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(Math.min(width, height) * 0.036)}px "Yu Gothic", sans-serif`;
    ctx.fillText('写真を選択してください', width / 2, height * 0.57);
    ctx.font = `500 ${Math.round(Math.min(width, height) * 0.018)}px "Yu Gothic", sans-serif`;
    ctx.fillStyle = 'rgba(255,253,247,.72)';
    ctx.fillText('カメラ・自撮り・アルバムから選べます', width / 2, height * 0.62);
  };

  const drawHarborStyle = (ctx: CanvasRenderingContext2D, width: number, height: number): void => {
    const overlay = ctx.createLinearGradient(0, height * 0.48, 0, height);
    overlay.addColorStop(0, 'rgba(13,42,50,0)');
    overlay.addColorStop(0.52, 'rgba(13,42,50,.58)');
    overlay.addColorStop(1, 'rgba(13,42,50,.96)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, height * 0.42, width, height * 0.58);

    const margin = width * 0.075;
    ctx.strokeStyle = 'rgba(255,253,247,.72)';
    ctx.lineWidth = Math.max(2, width * 0.0022);
    ctx.beginPath();
    ctx.moveTo(margin, height * 0.73);
    ctx.lineTo(width - margin, height * 0.73);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(255,253,247,.74)';
    ctx.font = `700 ${Math.round(width * 0.018)}px "Yu Gothic", sans-serif`;
    ctx.fillText('HAKODATE · MOTOMACHI', margin, height * 0.77);

    const titleSize = fitFontSize(ctx, state.title || '八幡坂', width - margin * 2, width * 0.092, width * 0.05);
    ctx.font = `600 ${titleSize}px "Yu Mincho", "Hiragino Mincho ProN", serif`;
    ctx.fillStyle = '#fffdf7';
    ctx.fillText(state.title || '八幡坂', margin, height * 0.875);

    ctx.font = `600 ${Math.round(width * 0.023)}px "Yu Gothic", sans-serif`;
    ctx.fillStyle = 'rgba(255,253,247,.74)';
    ctx.fillText(state.date, margin, height * 0.93);

    ctx.textAlign = 'right';
    ctx.font = `500 ${Math.round(width * 0.014)}px "Yu Gothic", sans-serif`;
    ctx.fillText('41.7639°N / 140.7118°E', width - margin, height * 0.93);
  };

  const drawSnowStyle = (ctx: CanvasRenderingContext2D, width: number, height: number): void => {
    const margin = width * 0.045;
    ctx.strokeStyle = 'rgba(255,253,247,.9)';
    ctx.lineWidth = Math.max(5, width * 0.008);
    ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

    const plateWidth = width * 0.82;
    const plateHeight = height * 0.19;
    const plateX = (width - plateWidth) / 2;
    const plateY = height * 0.73;
    roundedRect(ctx, plateX, plateY, plateWidth, plateHeight, width * 0.025);
    ctx.fillStyle = 'rgba(255,253,247,.9)';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#31515a';
    ctx.font = `700 ${Math.round(width * 0.015)}px "Yu Gothic", sans-serif`;
    ctx.fillText('A QUIET WINTER MEMORY', width / 2, plateY + plateHeight * 0.25);

    const titleSize = fitFontSize(ctx, state.title || '八幡坂', plateWidth * 0.86, width * 0.078, width * 0.046);
    ctx.font = `600 ${titleSize}px "Yu Mincho", "Hiragino Mincho ProN", serif`;
    ctx.fillStyle = '#18343d';
    ctx.fillText(state.title || '八幡坂', width / 2, plateY + plateHeight * 0.62);

    ctx.font = `600 ${Math.round(width * 0.02)}px "Yu Gothic", sans-serif`;
    ctx.fillStyle = '#527f88';
    ctx.fillText(state.date, width / 2, plateY + plateHeight * 0.84);
  };

  const drawBrickStyle = (ctx: CanvasRenderingContext2D, width: number, height: number): void => {
    const outer = width * 0.055;
    const bottomBand = height * 0.22;
    ctx.fillStyle = '#f3ede1';
    ctx.fillRect(0, height - bottomBand, width, bottomBand);

    ctx.fillStyle = '#9c5946';
    ctx.fillRect(outer, height - bottomBand + outer * 0.55, width - outer * 2, Math.max(5, width * 0.008));

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#744235';
    ctx.font = `700 ${Math.round(width * 0.017)}px "Yu Gothic", sans-serif`;
    ctx.fillText('PORT CITY POSTCARD', outer, height - bottomBand * 0.58);

    const titleSize = fitFontSize(ctx, state.title || '八幡坂', width - outer * 2, width * 0.083, width * 0.048);
    ctx.font = `600 ${titleSize}px "Yu Mincho", "Hiragino Mincho ProN", serif`;
    ctx.fillStyle = '#18343d';
    ctx.fillText(state.title || '八幡坂', outer, height - bottomBand * 0.24);

    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(width * 0.021)}px "Yu Gothic", sans-serif`;
    ctx.fillStyle = '#744235';
    ctx.fillText(state.date, width - outer, height - bottomBand * 0.24);
  };

  const render = (): void => {
    const selectedSize = SIZES[state.size];
    if (canvas.width !== selectedSize.width || canvas.height !== selectedSize.height) {
      canvas.width = selectedSize.width;
      canvas.height = selectedSize.height;
      canvas.style.aspectRatio = `${selectedSize.width} / ${selectedSize.height}`;
    }

    const width = canvas.width;
    const height = canvas.height;
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#18343d';
    context.fillRect(0, 0, width, height);

    if (state.style === 'brick') {
      context.fillStyle = '#f3ede1';
      context.fillRect(0, 0, width, height);
      const margin = width * 0.055;
      const bottomBand = height * 0.22;
      context.save();
      context.beginPath();
      context.rect(margin, margin, width - margin * 2, height - bottomBand - margin * 0.4);
      context.clip();
      if (state.image) {
        drawCoverImage(context, state.image, margin, margin, width - margin * 2, height - bottomBand - margin * 0.4);
      } else {
        context.save();
        context.translate(margin, margin);
        drawPlaceholder(context, width - margin * 2, height - bottomBand - margin * 0.4);
        context.restore();
      }
      context.restore();
      drawBrickStyle(context, width, height);
    } else {
      if (state.image) drawCoverImage(context, state.image, 0, 0, width, height);
      else drawPlaceholder(context, width, height);

      if (state.style === 'harbor') drawHarborStyle(context, width, height);
      else drawSnowStyle(context, width, height);
    }
  };

  const resetPosition = (): void => {
    state.zoom = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    zoomInput.value = '1';
    if (zoomValue) zoomValue.textContent = '100%';
    render();
  };

  const loadFile = (file: File): void => {
    if (!file.type.startsWith('image/')) {
      setStatus('画像ファイルを選択してください。', true);
      return;
    }
    if (file.size > 30 * 1024 * 1024) {
      setStatus('30MB以下の画像を選択してください。', true);
      return;
    }

    if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      state.image = image;
      state.imageUrl = objectUrl;
      resetPosition();
      downloadButton.disabled = false;
      setStatus('写真を読み込みました。プレビューをドラッグして位置を調整できます。');
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setStatus('写真を読み込めませんでした。別の画像をお試しください。', true);
    };
    image.src = objectUrl;
  };

  fileInputs.forEach((input) => {
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (file) loadFile(file);
      input.value = '';
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-file-trigger]').forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.dataset.fileTrigger;
      if (!targetId) return;
      root.querySelector<HTMLInputElement>(`#${targetId}`)?.click();
    });
  });

  root.querySelectorAll<HTMLInputElement>('input[name="card-size"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.size = input.value as CardSizeKey;
      state.offsetX = 0;
      state.offsetY = 0;
      render();
      setStatus(`サイズを「${SIZES[state.size].label}」に変更しました。`);
    });
  });

  root.querySelectorAll<HTMLInputElement>('input[name="card-style"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.style = input.value as CardStyleKey;
      render();
    });
  });

  titleInput.addEventListener('input', () => {
    state.title = titleInput.value.trim() || '八幡坂';
    render();
  });

  dateInput.addEventListener('input', () => {
    state.date = dateInput.value.trim() || defaultDate;
    render();
  });

  zoomInput.addEventListener('input', () => {
    state.zoom = Number(zoomInput.value);
    if (zoomValue) zoomValue.textContent = `${Math.round(state.zoom * 100)}%`;
    render();
  });

  resetButton.addEventListener('click', resetPosition);

  let pointerId: number | null = null;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener('pointerdown', (event) => {
    if (!state.image) return;
    pointerId = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    canvas.dataset.dragging = 'true';
  });

  canvas.addEventListener('pointermove', (event) => {
    if (pointerId !== event.pointerId || !state.image) return;
    const rect = canvas.getBoundingClientRect();
    state.offsetX += (event.clientX - lastX) / rect.width;
    state.offsetY += (event.clientY - lastY) / rect.height;
    state.offsetX = Math.max(-0.85, Math.min(0.85, state.offsetX));
    state.offsetY = Math.max(-0.85, Math.min(0.85, state.offsetY));
    lastX = event.clientX;
    lastY = event.clientY;
    render();
  });

  const endPointer = (event: PointerEvent): void => {
    if (pointerId !== event.pointerId) return;
    pointerId = null;
    canvas.dataset.dragging = 'false';
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  };

  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  downloadButton.addEventListener('click', () => {
    if (!state.image) {
      setStatus('先に写真を選択してください。', true);
      return;
    }
    render();
    downloadButton.disabled = true;
    setStatus('画像を作成しています…');
    canvas.toBlob((blob) => {
      downloadButton.disabled = false;
      if (!blob) {
        setStatus('画像を作成できませんでした。', true);
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const safeTitle = (state.title || '八幡坂').replace(/[\\/:*?"<>|]/g, '-');
      anchor.href = url;
      anchor.download = `${safeTitle}-${state.date.replace(/[^0-9A-Za-z.-]/g, '-')}-${state.size}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus('記念カードを端末に保存しました。');
    }, 'image/png');
  });

  window.addEventListener('beforeunload', () => {
    if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
  });

  render();
}
