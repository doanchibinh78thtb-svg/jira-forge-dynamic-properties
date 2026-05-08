import Resolver from '@forge/resolver';
import { api, route } from '@forge/api';

const resolver = new Resolver();

export const getRiskScore = async ({ extension }) => {
  const issueKey = extension.issue.key;
  try {
    const response = await api.asApp().requestJira(
      route`/rest/api/3/issue/${issueKey}?fields=priority`
    );
    const data = await response.json();
    const priority = data.fields.priority?.name || 'Medium';

    if (['Highest', 'Critical'].includes(priority)) {
      return {
        status: { type: 'lozenge', value: { label: 'High Risk', type: 'removed' } }
      };
    } else if (priority === 'High') {
      return {
        status: { type: 'lozenge', value: { label: 'Medium Risk', type: 'moved' } }
      };
    } else {
      return {
        status: { type: 'lozenge', value: { label: 'Low Risk', type: 'success' } }
      };
    }
  } catch (error) {
    console.error('DynamicProperties Error:', error);
    return {
      status: { type: 'lozenge', value: { label: 'Error', type: 'default' } }
    };
  }
};

resolver.define('getIssueFullDetails', async (req) => {
  const issueKey = req.payload.issueKey;
  const response = await api.asApp().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=priority,issuetype,assignee,created`
  );
  const data = await response.json();
  return {
    priority: data.fields.priority?.name || 'N/A',
    issueType: data.fields.issuetype?.name || 'N/A',
    assignee: data.fields.assignee?.displayName || 'Unassigned',
    created: data.fields.created
  };
});

export const handler = resolver.getDefinitions();