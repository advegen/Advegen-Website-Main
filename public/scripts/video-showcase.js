(function () {
  function initVideoShowcase() {
    for (const button of document.querySelectorAll('[data-video-play]')) {
      if (button.dataset.videoBound === 'true') continue;
      button.dataset.videoBound = 'true';
      button.addEventListener('click', function () {
        var frame = button.closest('[data-video-frame]');
        var provider = button.getAttribute('data-video-provider');
        var videoId = button.getAttribute('data-video-id');
        var title = button.getAttribute('data-video-title') || 'Video';
        if (!frame || provider !== 'youtube-nocookie' || !videoId) return;
        var iframe = document.createElement('iframe');
        iframe.className = 'video-embed';
        iframe.src =
          'https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(videoId) +
          '?autoplay=1&rel=0&modestbranding=1';
        iframe.title = title;
        iframe.allow =
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        frame.replaceChildren(iframe);
      });
    }
  }

  document.addEventListener('astro:page-load', initVideoShowcase);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideoShowcase, { once: true });
  } else {
    initVideoShowcase();
  }
})();
