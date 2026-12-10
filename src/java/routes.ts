export const courseHref = '#/core-java'
export const topicHref = (id: string) => `${courseHref}/${id}`

export const availableTopicIds = [
  'introduction', 'jdk-jre-jvm', 'first-program', 'tokens', 'variables', 'operators', 'type-casting',
] as const
