import * as React from "react";
import Link from "next/link";

import { Analogy } from "./analogy";
import { Callout } from "./callout";
import { KeyTerm } from "./key-term";
import { Quiz } from "./quiz";
import { ApiSimulator } from "./api-simulator";
import { JsonViewer } from "./json-viewer";
import { RequestLifecycle } from "./request-lifecycle";
import { OrderingChallenge } from "./ordering-challenge";
import { RelationshipExplorer } from "./relationship-explorer";
import { LogicPlayground } from "./logic-playground";
import { CategorizeChallenge } from "./categorize-challenge";
import { BlueprintBuilder } from "./blueprint-builder";

/** Anchor that uses Next's client-side routing for internal links. */
function MdxLink({
  href = "",
  children,
  ...props
}: React.ComponentProps<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" {...props}>
      {children}
    </a>
  );
}

/**
 * Components available inside every MDX lesson. Prose HTML elements (h2, p,
 * ul, …) are styled by the `prose` wrapper on the lesson page; here we add the
 * interactive custom components and a smart link.
 */
export const mdxComponents = {
  a: MdxLink,
  Analogy,
  Callout,
  KeyTerm,
  Quiz,
  ApiSimulator,
  JsonViewer,
  RequestLifecycle,
  OrderingChallenge,
  RelationshipExplorer,
  LogicPlayground,
  CategorizeChallenge,
  BlueprintBuilder,
};
