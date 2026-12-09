import { h } from "../../shared/utils/dom.js";

export function createToaster(root) {
  let timer = null;
  return {
    show(text, { action = null, ms = 6000 } = {}) {
      clearTimeout(timer);
      root.replaceChildren(
        h("span", {}, text),
        action &&
          h(
            "button",
            {
              type: "button",
              class: "link",
              onclick: () => {
                hide();
                action.run();
              },
            },
            action.label,
          ),
      );
      timer = setTimeout(hide, ms);
    },
    hide: () => hide(),
  };
  function hide() {
    clearTimeout(timer);
    root.replaceChildren();
  }
}
