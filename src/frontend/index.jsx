import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, Stack, Strong, Spinner, Heading } from '@forge/react';
import { invoke, useProductContext } from '@forge/bridge';

const App = () => {
  const context = useProductContext();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (context?.extension?.issue?.key) {
      invoke('getIssueFullDetails', { issueKey: context.extension.issue.key })
        .then(setData);
    }
  }, [context]);

  if (!data) return <Spinner size="medium" />;

  return (
    <Stack space="space.200">
      <Heading as="h4">Risk Detail Assessment</Heading>
      <Text><Strong>Priority:</Strong> {data.priority}</Text>
      <Text><Strong>Issue Type:</Strong> {data.issueType}</Text>
      <Text><Strong>Assignee:</Strong> {data.assignee}</Text>
      <Text><Strong>Created Date:</Strong> {new Date(data.created).toLocaleDateString('en-US')}</Text>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);