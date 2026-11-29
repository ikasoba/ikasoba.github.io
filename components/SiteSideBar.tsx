import { asset } from "dejamu/comptime.ts";
import { BannerCopyButton } from "./BannerCopyButton.islands.tsx";

export default function SiteSideBar() {
  return (
    <div role="navigation" className="sidebar">
      <label className="sidebar-slider">
        <input name="sidebar-mode" type="checkbox" checked={false} /> ❏ めにゅ～ ❏
      </label>

      <div className="sidebar-content">
        <ul className="sidebar-menu">
          <li>
            <a href={`${projectRoot}/`}>★トップ★</a>
          </li>
          <li>
            <a href={`${projectRoot}/bbs.html`}>★掲示板★</a>
          </li>
        </ul>

        ❏ リンク集 ❏
        <ul className="sidebar-menu">
          <li>
            <a href="https://github.com/ikasoba">★ｷﾞｯﾄﾊﾌﾞ★</a>
          </li>
          <li>
            <a href="https://twitter.com/ikasoba000">★ﾂｲｯﾀｰ★</a>
          </li>
          <li>
            <a href="https://ikasoba.tumblr.com/">★Tumblr★</a>
          </li>
          <li>
            <a href={`${projectRoot}/atom.xml`}>★RSS★</a>
          </li>
        </ul>

        ❏ バナー集 ❏
        <ul className="sidebar-menu">
          <small>◇ なうぷれ ◇</small>
          <li>
            <a href="https://nowplaying.ikasoba.net/playing/ikasoba/url">
              <img
                width="112"
                height="28"
                src="https://nowplaying.ikasoba.net/playing/ikasoba"
              />
            </a>
            <br />
          </li>
          <small>◇ 当サイト ◇</small>
          <li>
            <a title="いかそばの部屋" href="https://ikasoba.net">
              <img
                width="110"
                height="40"
                src={asset("/static/banner.svg")}
              />
            </a>
            <br />
            <BannerCopyButton />
            <br />
          </li>
          <small title="管理人の友人が所有するホームページへのリンクです ٩(๑òωó๑)۶">
            ◇ 相互リンク ◇
          </small>
          <li>
            <a title="CAT5のホームページ" href="https://www.nekonet.cyou">
              <img
                width="110"
                height="32.5"
                src={asset(
                  "https://nekonet.cyou/img/Links/CAT5%E3%83%90%E3%83%8A%E3%83%BC.png",
                )}
              />
            </a>
            <br />
          </li>
          <li>
            <a
              title="Pikutsuki Meteor"
              href="https://piyopuffin.github.io/meteor/"
              target="_blank"
              rel="noopener"
            >
              <img
                src={asset("https://piyopuffin.github.io/meteor/banner.svg")}
                width="110"
                height="34.73"
                alt="Pikutsuki Meteor"
              />
            </a>
            <br />
          </li>
          <li>
            <a href="https://senju-museum.vercel.app/" target="_blank">
              <img
                alt="先住民の歴史博物館"
                loading="lazy"
                width="110"
                height="34.375"
                decoding="async"
                src={asset(
                  "https://senju-museum.vercel.app/images/%E5%85%88%E4%BD%8F%E6%B0%91%E3%81%AE%E6%AD%B4%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8.png",
                )}
              />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
