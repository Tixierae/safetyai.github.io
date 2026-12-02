(() => {
    const script = document.currentScript;
    const siteRoot = new URL('.', script.src);
    const dismissalKey = 'chatsafetyai-release-2026-11-30-dismissed';

    function cookieDismissed() {
        try {
            return document.cookie.split('; ').includes(dismissalKey + '=1');
        } catch {
            return false;
        }
    }

    function rememberDismissal() {
        try {
            // A session cookie is shared by existing and newly opened tabs.
            document.cookie = dismissalKey + '=1; Path=/; SameSite=Lax';
        } catch {
            // Session storage below also works when cookies are disabled.
        }
        try {
            sessionStorage.setItem(dismissalKey, '1');
        } catch {
            // The close button still works with storage disabled.
        }
    }

    if (cookieDismissed()) return;
    try {
        // Honor dismissals made by the previous homepage-only banner.
        if (sessionStorage.getItem(dismissalKey) === '1') {
            rememberDismissal();
            return;
        }
    } catch {
        // The announcement can still be displayed without session storage.
    }

    script.insertAdjacentHTML('beforebegin', `
        <aside class="release-banner">
            <div class="container">
                <p>
                    <span class="en-text">The <a target="_blank" rel="noopener" href="${siteRoot}updates/index.html">new version</a> of ChatSafetyAI is available. Try it now.</span>
                    <span class="fr-text">La <a target="_blank" rel="noopener" href="${siteRoot}updates/index.html">nouvelle version</a> de ChatSafetyAI est disponible. Essayez-la dès maintenant.</span>
                </p>
                <ul>
                    <li><a href="https://safetyapp.shinyapps.io/chatsafetyai/" target="_blank" rel="noopener">
                        <span class="en-text">Prod App</span>
                        <span class="fr-text">Appli de prod</span>
                    </a></li>
                    <li><a href="https://safetyapp.shinyapps.io/chatsafetyai_demo/" target="_blank" rel="noopener">
                        <span class="en-text">Demo App</span>
                        <span class="fr-text">Appli de démo</span>
                    </a></li>
                    <li><a target="_blank" rel="noopener" href="${siteRoot}index.html#demo-request">
                        <span class="en-text">Request Demo Access</span>
                        <span class="fr-text">Demander un accès à la démo</span>
                    </a></li>
                </ul>
            </div>
            <button class="release-banner-close" type="button">
                <span aria-hidden="true">&times;</span>
                <span class="close-label"><span class="en-text">Close announcement</span><span class="fr-text">Fermer l’annonce</span></span>
            </button>
        </aside>
    `);
    const banner = script.previousElementSibling;
    const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(dismissalKey) : null;

    function syncDismissal() {
        if (cookieDismissed()) banner.hidden = true;
    }

    if (channel) {
        channel.onmessage = () => { banner.hidden = true; };
    }
    window.addEventListener('pageshow', syncDismissal);
    document.addEventListener('visibilitychange', syncDismissal);

    banner.querySelector('.release-banner-close').addEventListener('click', () => {
        banner.hidden = true;
        rememberDismissal();
        if (channel) channel.postMessage('dismiss');
    });
})();
