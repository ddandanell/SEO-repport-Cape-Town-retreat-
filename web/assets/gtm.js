(function(){
 if(window.__rpGtmLoaded)return;
 window.__rpGtmLoaded=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 var id='GTM-N6JQRMCF';
 if(document.querySelector('script[src*="googletagmanager.com/gtm.js?id='+id+'"]'))return;
 window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
 var first=document.getElementsByTagName('script')[0];
 var tag=document.createElement('script');
 tag.async=true;
 tag.src='https://www.googletagmanager.com/gtm.js?id='+id;
 if(first&&first.parentNode)first.parentNode.insertBefore(tag,first);
 else (document.head||document.documentElement).appendChild(tag);
})();
