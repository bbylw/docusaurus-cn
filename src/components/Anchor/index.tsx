import type {ReactNode} from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';

/**
 * Registers an in-page anchor for Docusaurus' link checker and renders the
 * matching target. Used for option rows converted from API tables so deep
 * links such as `#disableInDev` resolve reliably.
 */
export default function Anchor({id}: {id: string}): ReactNode {
  useBrokenLinks().collectAnchor(id);
  return <a id={id} />;
}
