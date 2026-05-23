interface KnowledgeNode {
  id: string

  label: string

  relationships: string[]
}

export class KnowledgeGraphService {
  private static nodes =
    new Map<
      string,
      KnowledgeNode
    >()

  static addNode(
    label: string,

    relationships: string[] = []
  ) {
    const id =
      crypto.randomUUID()

    this.nodes.set(id, {
      id,

      label,

      relationships,
    })

    return id
  }

  static search(
    query: string
  ) {
    return Array.from(
      this.nodes.values()
    ).filter((node) =>
      node.label
        .toLowerCase()
        .includes(
          query.toLowerCase()
        )
    )
  }

  static getAll() {
    return Array.from(
      this.nodes.values()
    )
  }
}