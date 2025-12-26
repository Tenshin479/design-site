import site from '../content/site.json'
import capabilities from '../content/capabilities.json'
import resources from '../content/resources.json'
import projectA from '../content/projects/sample.json'

export function getSite() {
  return site
}

export function getCapabilities() {
  return capabilities.items
}

export function getResources() {
  return resources.items
}

export function getProjects() {
  return [projectA]
}

export function getProjectSlugs() {
  return getProjects().map((p) => p.slug)
}

export function getProjectBySlug(slug: string) {
  const list = getProjects()
  const found = list.find((p) => p.slug === slug)
  if (!found) throw new Error('Project not found')
  return found
}
