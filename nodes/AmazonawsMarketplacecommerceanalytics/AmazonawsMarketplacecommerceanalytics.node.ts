import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsMarketplacecommerceanalytics implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Marketplacecommerceanalytics',
		name: 'N8nDevAmazonawsMarketplacecommerceanalytics',
		icon: { light: 'file:./amazonaws-marketplacecommerceanalytics.png', dark: 'file:./amazonaws-marketplacecommerceanalytics.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Provides AWS Marketplace business intelligence data on-demand',
		defaults: { name: 'Amazonaws Marketplacecommerceanalytics' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsMarketplacecommerceanalyticsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
