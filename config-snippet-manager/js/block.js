(function (blocks, blockEditor, components, element, i18n) {
  var registerBlockType = blocks.registerBlockType;
  var useBlockProps = blockEditor.useBlockProps;
  var InspectorControls = blockEditor.InspectorControls;
  var PanelBody = components.PanelBody;
  var SelectControl = components.SelectControl;
  var TextControl = components.TextControl;
  var RangeControl = components.RangeControl;
  var ToggleControl = components.ToggleControl;
  var TextareaControl = components.TextareaControl;
  var el = element.createElement;
  var Fragment = element.Fragment;
  var __ = i18n.__;

  var LANGUAGE_OPTIONS = [
    { label: __( "Bash / Shell", "config-snippet-manager" ), value: "bash" },
    { label: __( "YAML", "config-snippet-manager" ), value: "yaml" },
    { label: __( "Conf", "config-snippet-manager" ), value: "nginx" },
    { label: __( "INI", "config-snippet-manager" ), value: "ini" },
    { label: __( "Dockerfile", "config-snippet-manager" ), value: "docker" },
    { label: __( "TOML", "config-snippet-manager" ), value: "toml" },
    { label: __( "JSON", "config-snippet-manager" ), value: "json" },
    { label: __( "Plain Text", "config-snippet-manager" ), value: "plaintext" },
  ];

  var EXTENSION_MAP = {
    bash: ".sh",
    yaml: ".yml",
    nginx: ".conf",
    ini: ".ini",
    docker: ".dockerfile",
    toml: ".toml",
    json: ".json",
    plaintext: ".txt",
  };

  function getLanguageLabel(value) {
    for (var i = 0; i < LANGUAGE_OPTIONS.length; i++) {
      if (LANGUAGE_OPTIONS[i].value === value) {
        return LANGUAGE_OPTIONS[i].label;
      }
    }
    return value;
  }

  function Edit(props) {
    var attributes = props.attributes;
    var setAttributes = props.setAttributes;
    var code = attributes.code;
    var language = attributes.language;
    var label = attributes.label;
    var collapseHeight = attributes.collapseHeight;
    var showOsToggle = attributes.showOsToggle;
    var blockProps = useBlockProps({ className: "csm-editor-wrapper" });

    return el(
      Fragment,
      null,
      el(
        InspectorControls,
        null,
        el(
          PanelBody,
          { title: __( "Snippet Settings", "config-snippet-manager" ), initialOpen: true },
          el(SelectControl, {
            label: __( "Language", "config-snippet-manager" ),
            value: language,
            options: LANGUAGE_OPTIONS,
            onChange: function (val) {
              setAttributes({ language: val });
            },
          }),
          el(RangeControl, {
            label: __( "Collapse after (lines)", "config-snippet-manager" ),
            value: collapseHeight,
            min: 5,
            max: 100,
            onChange: function (val) {
              setAttributes({ collapseHeight: val });
            },
          }),
          el(ToggleControl, {
            label: __( "Show OS path switcher", "config-snippet-manager" ),
            checked: showOsToggle,
            onChange: function (val) {
              setAttributes({ showOsToggle: val });
            },
          }),
        ),
      ),
      el(
        "div",
        blockProps,
        el(TextControl, {
          label: __( "Label (optional)", "config-snippet-manager" ),
          value: label,
          placeholder: __( "e.g. app.conf", "config-snippet-manager" ),
          onChange: function (val) {
            setAttributes({ label: val });
          },
        }),
        el(TextareaControl, {
          label: __( "Code snippet", "config-snippet-manager" ),
          value: code,
          rows: 12,
          style: { fontFamily: "JetBrains Mono, monospace", fontSize: "13px" },
          onChange: function (val) {
            setAttributes({ code: val });
          },
        }),
        el(
          "p",
          { style: { color: "#8a8070", fontSize: "12px", margin: "4px 0 0" } },
          "Language: ",
          el("strong", null, getLanguageLabel(language)),
          " · Collapses at ",
          el("strong", null, String(collapseHeight)),
          " lines",
          showOsToggle ? " · OS toggle enabled" : "",
        ),
      ),
    );
  }

  function Save(props) {
    var attributes = props.attributes;
    var code = attributes.code;
    var language = attributes.language;
    var label = attributes.label;
    var collapseHeight = attributes.collapseHeight;
    var showOsToggle = attributes.showOsToggle;
    var blockProps = useBlockProps.save({
      className: "csm-block csm-lang-" + language,
    });
    var lineCount = (code || "").split("\n").length;
    var needsCollapse = lineCount > collapseHeight;
    var ext = EXTENSION_MAP[language] || ".txt";
    var safeName =
      (label || "snippet")
        .replace(/[^a-z0-9_.-]/gi, "-")
        .replace(/\.[a-z0-9]+$/i, "")
        .toLowerCase() || "snippet";
    var filename = safeName + ext;

    return el(
      "div",
      Object.assign({}, blockProps, {
        "data-collapse-height": String(collapseHeight),
        "data-show-os-toggle": showOsToggle ? "true" : "false",
        "data-filename": filename,
      }),
      el(
        "div",
        { className: "csm-header" },
        el(
          "div",
          { className: "csm-header-left" },
          label ? el("span", { className: "csm-label" }, label) : null,
          el("span", { className: "csm-badge" }, getLanguageLabel(language)),
        ),
        el(
          "div",
          { className: "csm-actions" },
          showOsToggle
            ? el(
                "button",
                {
                  className: "csm-btn csm-os-btn",
                  "data-os": "linux",
                  "aria-label": "Toggle OS paths",
                },
                el("span", { className: "csm-os-label" }, "Linux"),
              )
            : null,
          el(
            "button",
            { className: "csm-btn csm-comments-btn" },
            "Hide comments",
          ),
          el(
            "button",
            {
              className: "csm-btn csm-download-btn",
              "aria-label": "Download snippet",
            },
            "\u2193",
          ),
          el("button", { className: "csm-btn csm-copy-btn", "aria-label": "Copy snippet" }, "Copy"),
        ),
      ),
      el(
        "div",
        {
          className:
            "csm-code-wrapper" + (needsCollapse ? " is-collapsed" : ""),
        },
        el(
          "pre",
          null,
          el("code", { className: "language-" + language }, code),
        ),
      ),
      needsCollapse
        ? el("button", { className: "csm-expand-btn" }, "Show more \u25bc")
        : null,
    );
  }

  // v1 save output — preserved so existing blocks remain valid after any future save() change
  var deprecated = [
    {
      attributes: {
        code:          { type: "string",  default: "" },
        language:      { type: "string",  default: "bash" },
        label:         { type: "string",  default: "" },
        collapseHeight:{ type: "number",  default: 15 },
        showOsToggle:  { type: "boolean", default: false },
      },
      save: function (props) {
        var attributes = props.attributes;
        var code = attributes.code;
        var language = attributes.language;
        var label = attributes.label;
        var collapseHeight = attributes.collapseHeight;
        var showOsToggle = attributes.showOsToggle;
        var blockProps = useBlockProps.save({
          className: "csm-block csm-lang-" + language,
        });
        var lineCount = (code || "").split("\n").length;
        var needsCollapse = lineCount > collapseHeight;
        var ext = EXTENSION_MAP[language] || ".txt";
        var safeName =
          (label || "snippet")
            .replace(/[^a-z0-9_.-]/gi, "-")
            .replace(/\.[a-z0-9]+$/i, "")
            .toLowerCase() || "snippet";
        var filename = safeName + ext;

        return el(
          "div",
          Object.assign({}, blockProps, {
            "data-collapse-height": String(collapseHeight),
            "data-show-os-toggle": showOsToggle ? "true" : "false",
            "data-filename": filename,
          }),
          el(
            "div",
            { className: "csm-header" },
            el(
              "div",
              { className: "csm-header-left" },
              label ? el("span", { className: "csm-label" }, label) : null,
              el("span", { className: "csm-badge" }, getLanguageLabel(language)),
            ),
            el(
              "div",
              { className: "csm-actions" },
              showOsToggle
                ? el(
                    "button",
                    {
                      className: "csm-btn csm-os-btn",
                      "data-os": "linux",
                      "aria-label": "Toggle OS paths",
                    },
                    el("span", { className: "csm-os-label" }, "Linux"),
                  )
                : null,
              el(
                "button",
                { className: "csm-btn csm-comments-btn" },
                "Hide comments",
              ),
              el(
                "button",
                {
                  className: "csm-btn csm-download-btn",
                  "aria-label": "Download snippet",
                },
                "↓",
              ),
              el("button", { className: "csm-btn csm-copy-btn" }, "Copy"),
            ),
          ),
          el(
            "div",
            {
              className:
                "csm-code-wrapper" + (needsCollapse ? " is-collapsed" : ""),
              "data-collapse-height": String(collapseHeight),
            },
            el(
              "pre",
              null,
              el("code", { className: "language-" + language }, code),
            ),
          ),
          needsCollapse
            ? el("button", { className: "csm-expand-btn" }, "Show more ▼")
            : null,
        );
      },
    },
  ];

  registerBlockType("csm/config-snippet", {
    edit: Edit,
    save: Save,
    deprecated: deprecated,
  });
})(
  window.wp.blocks,
  window.wp.blockEditor,
  window.wp.components,
  window.wp.element,
  window.wp.i18n,
);
