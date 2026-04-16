import React, { useEffect } from 'react';

const TAWK_PROPERTY_ID = '675d9af449e2fd8dfef4db28';
const TAWK_WIDGET_ID = '1ies73heh';

const LiveChat = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    script.onerror = () => {
      script.remove();
    };
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
};

export default LiveChat;
