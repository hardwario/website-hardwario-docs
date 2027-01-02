---
slug: node-red-programming
title: Node-RED programming
---
import Image from '@theme/IdealImage';
import ReactPlayer from 'react-player'

:::info[Earlier generation]

This page is about HARDWARIO Playground, the app for the earlier generation of TOWER firmware. For the new firmware, use [**TOWER Playground**](../tower-playground/index.md). To move a kit you already have, follow the [**migration guide**](../tower-playground/migration.md).

:::

In this chapter, we will go over the **Functions Tab** of Playground.

:::info

The **Functions Tab** uses the [**Node-RED**](https://nodered.org/about/) tool for working with TOWER and other devices.

We can't cover everything about this tool in this tutorial so if you want to learn more, you can visit the [**Node-RED documentation**](https://nodered.org/docs/).

:::


## Functions tab

You should see a screen that looks like this

<Image img={require('./images/playground-functions.png')} alt="Functions tab with the embedded Node-RED editor: node palette, empty Flow 1, and info sidebar" />

### Nodes

On the left side of the screen, there is a list of nodes that you can use for multiple actions in the Node-RED programming.

:::info

There are a lot of nodes available for Node-RED that you can install but you should be able to work with TOWER devices just with the available preinstalled nodes.

:::

<div class="container">
  <div class="row">
    <div class="col col--2">
      <div><Image img={require('./images/node-red-mqtt-node.png')} alt="The mqtt in node from the Node-RED palette" /></div>
    </div>
    <div class="col col--8">
    </div>
  </div>
</div>

<br />

You can use nodes for multiple functions. As an example, there is a **data visualization** that is tightly connected with the [**Dashboard Tab**](./data-visualization.md).

:::info

To learn more about Node-RED flows please visit [**our projects on hackster.io**](https://www.hackster.io/hardwario/projects?part_id=73696). Each project that uses Node-RED has a lot of information about how to work with it.

:::

:::tip

To learn about the next tab visit [**Data Visualization**](./data-visualization.md).

:::

## Video tutorial

If you prefer a video guide, you can watch this video for the older Playground version, but it works the same.

<ReactPlayer controls src='https://youtu.be/VW_-RCIZ9rY' />


