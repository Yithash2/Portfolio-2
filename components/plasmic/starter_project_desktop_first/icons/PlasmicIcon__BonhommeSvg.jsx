/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function BonhommeSvgIcon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      version={"1.1"}
      viewBox={"0 0 71.227 39.09"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <g fill={"currentColor"} transform={"translate(-7.06 -9.06)"}>
        <path
          fillOpacity={"1"}
          d={
            "M18.778 14.92a5.86 5.86 0 0 1-5.847 5.86 5.86 5.86 0 0 1-5.871-5.836 5.86 5.86 0 0 1 5.824-5.883 5.86 5.86 0 0 1 5.894 5.812l-5.859.047z"
          }
        ></path>

        <path
          fillOpacity={"1"}
          d={
            "M10.61 22.275c6.26 1.017 9.685-1.382 10.352-4.445.184.211 15.174 5.824 26.837 2.186l1.639 3.686c-14.672 5.422-26.254-2.195-25.692-1.811 15.93 10.883 39.944 2.356 44.692-1.785l3.936 3.997c-4.18 5.888-17.308 9.082-24.999 10.283 7.445.998 17.42-.239 26.11-5.046l4.802 4.214c-31.539 15.552-51.356 4.43-59.137-2.766 1.507 1.05 3.406 8.715 25.518 12.534l-.839 4.829c-11.276-1.61-31.343-8.46-33.219-25.876"
          }
        ></path>

        <circle cx={"23.244"} cy={"22.124"} r={".009"}></circle>
      </g>
    </svg>
  );
}

export default BonhommeSvgIcon;
/* prettier-ignore-end */
