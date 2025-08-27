import { useEffect } from "react";

const useMatomoTracking = () => {
    useEffect(() => {
        // @todo fix this
        if (!window._paq) {
            //window._paq = window._paq || [];
            /* (function () {
                var u = "//matomo.danielwahl.lu/";
                window._paq.push(["setTrackerUrl", u + "matomo.php"]);
                window._paq.push(["setSiteId", "13"]);

                var d = document,
                    g = d.createElement("script"),
                    s = d.getElementsByTagName("script")[0];
                g.type = "text/javascript";
                g.async = true;
                g.src = u + "matomo.js";
                s.parentNode.insertBefore(g, s);
            })();*/
        }
    }, []); // Empty dependency array means this effect will only run once, similar to componentDidMount
};

export default useMatomoTracking;
