import { Children, type ReactElement, type ReactNode, cloneElement, isValidElement } from "react";

import { cz } from "../typography.ts";

function typesetNode(node: ReactNode): ReactNode {
  if (typeof node === "string") {
    return cz(node);
  }
  if (isValidElement<{ readonly children?: ReactNode }>(node)) {
    const { children } = node.props;
    return children === undefined
      ? node
      : cloneElement(
          node,
          undefined,
          Children.map(children, (child) => typesetNode(child)),
        );
  }
  return node;
}

interface Props {
  readonly children: ReactNode;
}

/**
 * Použije českou typografii (`cz`) na texty zapsané přímo v JSX, včetně vnořených značek.
 * Texty z dat jsou upravené už při načtení, sem patří jen statické texty komponent.
 */
export function Typeset({ children }: Props): ReactElement {
  return <>{Children.map(children, (child) => typesetNode(child))}</>;
}
