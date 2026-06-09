import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Generate Data Set",
					"value": "Generate Data Set",
					"action": "Generate Data Set",
					"description": "Given a data set type and data set publication date, asynchronously publishes the requested data set to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet"
						}
					}
				},
				{
					"name": "Start Support Data Export",
					"value": "Start Support Data Export",
					"action": "Start Support Data Export",
					"description": "Given a data set type and a from date, asynchronously publishes the requested customer support data to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD'T'HH-mm-ss'Z'.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MarketplaceCommerceAnalytics20150701.GenerateDataSet",
			"type": "options",
			"options": [
				{
					"name": "Marketplace Commerce Analytics 20150701 Generate Data Set",
					"value": "MarketplaceCommerceAnalytics20150701.GenerateDataSet"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Set Type",
			"name": "dataSetType",
			"type": "options",
			"default": "customer_subscriber_hourly_monthly_subscriptions",
			"description": "<p>The desired data set type.</p> <p> <ul> <li> <strong>customer_subscriber_hourly_monthly_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>customer_subscriber_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_usage_by_instance_type</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_fees</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_free_trial_conversions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_instances</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_canceled_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_billing_and_revenue_data</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior.</p> </li> <li> <strong>monthly_revenue_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>monthly_revenue_field_demonstration_usage</strong> <p>From 2018-03-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_flexible_payment_schedule</strong> <p>From 2018-11-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_instance_hours</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_customer_geo</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_uncollected_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_disbursed_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_past_due_funds</strong> <p>From 2018-04-07 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_uncollected_funds_breakdown</strong> <p>From 2019-10-04 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>sales_compensation_billed_revenue</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior, and up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>us_sales_and_use_tax_records</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product_with_uncollected_funds</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_industry</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_revenue</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_geography</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> </ul> </p>",
			"options": [
				{
					"name": "Customer Subscriber Hourly Monthly Subscriptions",
					"value": "customer_subscriber_hourly_monthly_subscriptions"
				},
				{
					"name": "Customer Subscriber Annual Subscriptions",
					"value": "customer_subscriber_annual_subscriptions"
				},
				{
					"name": "Daily Business Usage By Instance Type",
					"value": "daily_business_usage_by_instance_type"
				},
				{
					"name": "Daily Business Fees",
					"value": "daily_business_fees"
				},
				{
					"name": "Daily Business Free Trial Conversions",
					"value": "daily_business_free_trial_conversions"
				},
				{
					"name": "Daily Business New Instances",
					"value": "daily_business_new_instances"
				},
				{
					"name": "Daily Business New Product Subscribers",
					"value": "daily_business_new_product_subscribers"
				},
				{
					"name": "Daily Business Canceled Product Subscribers",
					"value": "daily_business_canceled_product_subscribers"
				},
				{
					"name": "Monthly Revenue Billing And Revenue Data",
					"value": "monthly_revenue_billing_and_revenue_data"
				},
				{
					"name": "Monthly Revenue Annual Subscriptions",
					"value": "monthly_revenue_annual_subscriptions"
				},
				{
					"name": "Monthly Revenue Field Demonstration Usage",
					"value": "monthly_revenue_field_demonstration_usage"
				},
				{
					"name": "Monthly Revenue Flexible Payment Schedule",
					"value": "monthly_revenue_flexible_payment_schedule"
				},
				{
					"name": "Disbursed Amount By Product",
					"value": "disbursed_amount_by_product"
				},
				{
					"name": "Disbursed Amount By Product With Uncollected Funds",
					"value": "disbursed_amount_by_product_with_uncollected_funds"
				},
				{
					"name": "Disbursed Amount By Instance Hours",
					"value": "disbursed_amount_by_instance_hours"
				},
				{
					"name": "Disbursed Amount By Customer Geo",
					"value": "disbursed_amount_by_customer_geo"
				},
				{
					"name": "Disbursed Amount By Age Of Uncollected Funds",
					"value": "disbursed_amount_by_age_of_uncollected_funds"
				},
				{
					"name": "Disbursed Amount By Age Of Disbursed Funds",
					"value": "disbursed_amount_by_age_of_disbursed_funds"
				},
				{
					"name": "Disbursed Amount By Age Of Past Due Funds",
					"value": "disbursed_amount_by_age_of_past_due_funds"
				},
				{
					"name": "Disbursed Amount By Uncollected Funds Breakdown",
					"value": "disbursed_amount_by_uncollected_funds_breakdown"
				},
				{
					"name": "Customer Profile By Industry",
					"value": "customer_profile_by_industry"
				},
				{
					"name": "Customer Profile By Revenue",
					"value": "customer_profile_by_revenue"
				},
				{
					"name": "Customer Profile By Geography",
					"value": "customer_profile_by_geography"
				},
				{
					"name": "Sales Compensation Billed Revenue",
					"value": "sales_compensation_billed_revenue"
				},
				{
					"name": "Us Sales And Use Tax Records",
					"value": "us_sales_and_use_tax_records"
				}
			],
			"routing": {
				"send": {
					"property": "dataSetType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Set Publication Date",
			"name": "dataSetPublicationDate",
			"type": "string",
			"default": "",
			"description": "The date a data set was published. For daily data sets, provide a date with day-level granularity for the desired day. For monthly data sets except those with prefix disbursed_amount, provide a date with month-level granularity for the desired month (the day value will be ignored). For data sets with prefix disbursed_amount, provide a date with day-level granularity for the desired day. For these data sets we will look backwards in time over the range of 31 days until the first data set is found (the latest one).",
			"routing": {
				"send": {
					"property": "dataSetPublicationDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Name Arn",
			"name": "roleNameArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.",
			"routing": {
				"send": {
					"property": "roleNameArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination S 3 Bucket Name",
			"name": "destinationS3BucketName",
			"type": "string",
			"default": "",
			"description": "The name (friendly name, not ARN) of the destination S3 bucket.",
			"routing": {
				"send": {
					"property": "destinationS3BucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"displayName": "Destination S 3 Prefix",
			"name": "destinationS3Prefix",
			"type": "string",
			"default": "",
			"description": "(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name \"mybucket\" and the prefix \"myprefix/mydatasets\", the output file \"outputfile\" would be published to \"s3://mybucket/myprefix/mydatasets/outputfile\". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.",
			"routing": {
				"send": {
					"property": "destinationS3Prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sns Topic Arn",
			"name": "snsTopicArn",
			"type": "string",
			"default": "",
			"description": "Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.",
			"routing": {
				"send": {
					"property": "snsTopicArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"displayName": "Customer Defined Values",
			"name": "customerDefinedValues",
			"type": "json",
			"default": "{}",
			"description": "(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file. These key-value pairs can be used to correlated responses with tracking information from other systems.",
			"routing": {
				"send": {
					"property": "customerDefinedValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Data Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MarketplaceCommerceAnalytics20150701.StartSupportDataExport",
			"type": "options",
			"options": [
				{
					"name": "Marketplace Commerce Analytics 20150701 Start Support Data Export",
					"value": "MarketplaceCommerceAnalytics20150701.StartSupportDataExport"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Set Type",
			"name": "dataSetType",
			"type": "options",
			"default": "customer_support_contacts_data",
			"description": "<p> Specifies the data set type to be written to the output csv file. The data set types customer_support_contacts_data and test_customer_support_contacts_data both result in a csv file containing the following fields: Product Id, Product Code, Customer Guid, Subscription Guid, Subscription Start Date, Organization, AWS Account Id, Given Name, Surname, Telephone Number, Email, Title, Country Code, ZIP Code, Operation Type, and Operation Time. </p> <p> <ul> <li><i>customer_support_contacts_data</i> Customer support contact data. The data set will contain all changes (Creates, Updates, and Deletes) to customer support contact data from the date specified in the from_date parameter.</li> <li><i>test_customer_support_contacts_data</i> An example data set containing static test data in the same format as customer_support_contacts_data</li> </ul> </p>",
			"options": [
				{
					"name": "Customer Support Contacts Data",
					"value": "customer_support_contacts_data"
				},
				{
					"name": "Test Customer Support Contacts Data",
					"value": "test_customer_support_contacts_data"
				}
			],
			"routing": {
				"send": {
					"property": "dataSetType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "From Date",
			"name": "fromDate",
			"type": "string",
			"default": "",
			"description": "The start date from which to retrieve the data set in UTC. This parameter only affects the customer_support_contacts_data data set type.",
			"routing": {
				"send": {
					"property": "fromDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Name Arn",
			"name": "roleNameArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.",
			"routing": {
				"send": {
					"property": "roleNameArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination S 3 Bucket Name",
			"name": "destinationS3BucketName",
			"type": "string",
			"default": "",
			"description": "The name (friendly name, not ARN) of the destination S3 bucket.",
			"routing": {
				"send": {
					"property": "destinationS3BucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"displayName": "Destination S 3 Prefix",
			"name": "destinationS3Prefix",
			"type": "string",
			"default": "",
			"description": "(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name \"mybucket\" and the prefix \"myprefix/mydatasets\", the output file \"outputfile\" would be published to \"s3://mybucket/myprefix/mydatasets/outputfile\". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.",
			"routing": {
				"send": {
					"property": "destinationS3Prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sns Topic Arn",
			"name": "snsTopicArn",
			"type": "string",
			"default": "",
			"description": "Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.",
			"routing": {
				"send": {
					"property": "snsTopicArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"displayName": "Customer Defined Values",
			"name": "customerDefinedValues",
			"type": "json",
			"default": "{}",
			"description": "(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file.",
			"routing": {
				"send": {
					"property": "customerDefinedValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Support Data Export"
					]
				}
			}
		},
];
