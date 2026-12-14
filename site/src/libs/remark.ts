import { slug } from 'github-slugger'
import type { Heading, Nodes, Root } from 'mdast'
// Adds the MDX JSX nodes, such as `mdxJsxFlowElement`, to the types of mdast.
import type {} from 'mdast-util-mdx-jsx'
import type { Plugin } from 'unified'
import { visit } from 'unist-util-visit'

// The ids that the layout of @chassis-ui/docs gives its own elements. A heading must not take one.
const LAYOUT_IDS = new Set(['content', 'cxd-docs-nav'])

// The prefix of the id of a heading that needs one, by the component the heading is in.
const ID_PREFIXES: Record<string, string> = { CxSpec: 'spec', CxVariant: 'variant', CxProp: 'prop' }

function headingText(node: Nodes): string {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value
  return 'children' in node
    ? node.children.map((child) => headingText(child as Nodes)).join('')
    : ''
}

// A remark plugin that gives a heading an id of its own when the one Astro would make from its
// text is not a valid id or is one of the layout. The tabs copy the names of Figma as they are,
// and a name such as `_ Embed Message`, `10 Segments` or `content` makes `_-embed-message`,
// `10-segments` or `content`. Leading characters that are neither letters nor digits are dropped
// (`embed-message`); an id that then starts with a digit, or is one of the layout, takes the
// prefix of its component (`variant-10-segments`, `spec-content`). Astro keeps an id that is set.
// It runs after `remarkCxSpec`, which takes the numbers out of the headings of the specs.
export const remarkHeadingIds: Plugin<[], Root> = function () {
  return function remarkHeadingIdsPlugin(ast) {
    const walk = (node: Nodes, prefix: string) => {
      if (node.type === 'mdxJsxFlowElement' && node.name && ID_PREFIXES[node.name]) {
        prefix = ID_PREFIXES[node.name]
      }
      if (node.type === 'heading') setId(node, prefix)
      if ('children' in node) for (const child of node.children) walk(child as Nodes, prefix)
    }
    walk(ast, 'section')
  }
}

function setId(node: Heading, prefix: string) {
  const id = slug(headingText(node))
  if (/^[a-z]/.test(id) && !LAYOUT_IDS.has(id)) return
  const trimmed = id.replace(/^[^\p{L}\p{N}]+/u, '')
  const valid = /^\p{L}/u.test(trimmed) && !LAYOUT_IDS.has(trimmed)
  node.data = node.data ?? {}
  node.data.hProperties = { ...node.data.hProperties, id: valid ? trimmed : `${prefix}-${trimmed}` }
}

// A remark plugin to strip numbers from h3 headings within CxSpec components
// This must run before IDs are generated to prevent invalid CSS selectors like #1-heading
export const remarkCxSpec: Plugin<[], Root> = function () {
  return function remarkCxSpecPlugin(ast) {
    visit(ast, 'mdxJsxFlowElement', (node) => {
      // Check if this is a CxSpec component
      const isCxSpec = node.name === 'cxSpec' || node.name === 'CxSpec' || node.name === 'cxspec'

      if (isCxSpec && node.children) {
        // Collect transformations to avoid issues with tree modification during iteration
        const insertions: Array<{ index: number; pNode: any }> = []

        // Find heading nodes within CxSpec
        for (let i = 0; i < node.children.length; i++) {
          const child = node.children[i]
          if (child.type === 'heading' && child.depth === 3 && child.children?.length > 0) {
            const firstChild = child.children[0]
            if (firstChild?.type === 'text') {
              // Match "1. Heading Text" pattern
              const match = firstChild.value.match(/^(\d+)\.\s*(.*)/)
              if (match) {
                const number = match[1]
                const remainingText = match[2]

                // Create a paragraph node with the number
                const pNode = {
                  type: 'paragraph',
                  children: [{ type: 'text', value: number }],
                  data: {
                    hProperties: {
                      class: 'number'
                    }
                  }
                }

                // Update heading text (remove the number)
                firstChild.value = remainingText

                // Store insertion (will be applied in reverse order)
                insertions.push({ index: i, pNode })
              }
            }
          }
        }

        // Apply insertions in reverse order to maintain correct indices
        for (let i = insertions.length - 1; i >= 0; i--) {
          const { index, pNode } = insertions[i]
          node.children.splice(index, 0, pNode)
        }
      }
    })
  }
}
