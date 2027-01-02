---
slug: spaces
title: Spaces
description: "A Space is the top-level organizational unit in HARDWARIO Cloud that holds all devices, tags, connectors, variables and users."
---

# Spaces

A **Space** is the top-level organizational unit in HARDWARIO Cloud. Everything (devices, tags, connectors, variables, and users) lives inside a space.

Typical use cases:
- One space per **customer** deployment
- One space per **project** or environment (e.g. `myproject-dev`, `myproject-prod`)
- A personal space for development and testing

## Space types

| Type | Description |
|---|---|
| **personal** | Automatically created for every user account. Your private workspace |
| **team** | Shared workspace for a group of users |
| **default** | Standard space type for customer deployments |
| **premium** | Space with extended limits or features |

## Creating a space

1. In the top-right corner, open **SPACES** and click **+ NEW SPACE**.

   ![The SPACES page with the "+ NEW SPACE" button highlighted](images/spaces-new-space.png)

2. Enter a name following the [naming conventions](/cloud/#naming-conventions), then click **CREATE**.

   ![The "Create new space" dialog: enter a name and click CREATE](images/create-space.png)

The new space appears in your space switcher immediately.

## Space overview

When you open a space, the left sidebar shows all available sections:

- **Devices**: all devices registered in this space
- **Messages**: uplink and downlink messages across all devices
- **Tags**: tag management
- **Connectors**: forwarding of messages to your own systems
- **Users**: space members and their roles
- **API Keys**: keys for the [REST API](/cloud/api)
- **Variables**: decryption keys and other space-level variables
- **Batch ops**: progress of firmware updates and configurations sent to many devices at once

## Members

You can invite other users to collaborate in your space. Each member has a role:

| Role | Permissions |
|---|---|
| **Admin** | Full access. Can add/remove devices, manage connectors, invite users, change settings |
| **User** | Read-only access. Can view devices and messages but cannot make changes |

To invite members and manage their roles, see [**Users**](/cloud/users) under **Administration**.

:::info

A user can be a member of multiple spaces with different roles in each.

:::

## API keys

Each space has its own API keys for programmatic access. API keys are scoped to the space and can be used to list devices, retrieve messages, and send downlinks via the [REST API](/cloud/api).

To create an API key, go to **API Keys** in the left sidebar of your space.
