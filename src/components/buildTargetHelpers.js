const motionProperties = ["animation", "filter", "transform", "transition"];

export function getBuildTargetBounds(target) {
  const isTextTarget =
    target.dataset.sectionBuild === "type" ||
    target.dataset.projectBuild === "type";

  if (!isTextTarget) return target.getBoundingClientRect();

  const range = document.createRange();
  range.selectNodeContents(target);
  const textBounds = range.getBoundingClientRect();

  return textBounds.width && textBounds.height
    ? textBounds
    : target.getBoundingClientRect();
}

export function isElementInViewport(target) {
  const bounds = target.getBoundingClientRect();
  const visibleWidth =
    Math.min(bounds.right, window.innerWidth) - Math.max(bounds.left, 0);
  const visibleHeight =
    Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);

  return (
    bounds.width > 0 &&
    bounds.height > 0 &&
    visibleWidth > 0 &&
    visibleHeight > 0
  );
}

export function freezeBuildTargetMotion(target) {
  const isTextTarget =
    target.dataset.sectionBuild === "type" ||
    target.dataset.projectBuild === "type";
  const elements = [
    ...(isTextTarget ? [target] : []),
    ...target.querySelectorAll("[data-reveal]"),
  ];
  const styles = elements.map((element) => ({
    element,
    properties: motionProperties.map((property) => ({
      property,
      value: element.style.getPropertyValue(property),
      priority: element.style.getPropertyPriority(property),
    })),
  }));

  elements.forEach((element) => {
    motionProperties.forEach((property) => {
      element.style.setProperty(property, "none", "important");
    });
  });

  return () => {
    styles.forEach(({ element, properties }) => {
      properties.forEach(({ property, value, priority }) => {
        if (value) {
          element.style.setProperty(property, value, priority);
        } else {
          element.style.removeProperty(property);
        }
      });
    });
  };
}
