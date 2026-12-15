import type { APIRoute, GetStaticPaths } from 'astro';
import { csDiagram, csDiagramNames } from '@/utils/cs-diagrams.mjs';

export const getStaticPaths = (() => csDiagramNames().map((name) => ({
  params: { diagram: name.slice(0, -'.svg'.length) },
}))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  new Response(csDiagram(params.diagram + '.svg').markup, {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
