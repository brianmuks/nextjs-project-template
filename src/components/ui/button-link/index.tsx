"use client";

import NextLink from "next/link";
import Button, { type ButtonProps } from "@mui/material/Button";

export type ButtonLinkProps = Omit<ButtonProps<"a">, "href"> & {
  href: string;
  /** Opens off-site links (e.g. wa.me) in a new tab. */
  external?: boolean;
};

// A button that navigates. Internal links use next/link for client-side
// navigation; external ones are plain anchors.
export function ButtonLink({ href, external, ...props }: ButtonLinkProps) {
  if (external) {
    return (
      <Button
        variant="contained"
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      />
    );
  }
  return (
    <Button variant="contained" component={NextLink} href={href} {...props} />
  );
}
