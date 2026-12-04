import type { APIRoute } from 'astro';
import { research, bibtex, type Preprint } from '../../lib/research';

export async function getStaticPaths() {
  return (await research()).preprints.map((paper) => ({ params: { slug: paper.id }, props: { paper } }));
}

export const GET: APIRoute<{ paper: Preprint }> = ({ props }) => new Response(bibtex(props.paper), { headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' } });
