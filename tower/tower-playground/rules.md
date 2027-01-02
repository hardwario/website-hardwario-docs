---
slug: rules
title: Rules
title_meta: "Rules (TOWER Playground)"
description: Rules in TOWER Playground let nodes work together without programming, for example switch a relay with a button or warn you about high CO₂.
---

# Rules

A rule says what should happen by itself: **when** something comes, **only if** something holds, **then** do this. You make it in a form, without programming.

<img className="app-screenshot" src="/img/tower-playground/rules.webp" alt="The page Rules with a list of rules and the log of what they did" width="1200" height="885" />

## Make a rule

1. Open **Rules** and click **New rule**, or start with one of the ideas. They are made for the nodes you have.
2. Under **When**, choose the node and what starts the rule.
3. Under **Only if**, add conditions if you need any. All of them have to hold.
4. Under **Then**, add one or more steps. They are done in their order.
5. Save the rule. **Run now** in its menu tries the steps, whatever the conditions say.

## The parts of a rule

| Part | What you can choose |
|---|---|
| **When** | An event, such as a click, several clicks in a row or motion; a value that rises above or falls below a limit; any change of a value; a node that went silent; a time of day on chosen days. |
| **Only if** | A value of any node, or a time of day. |
| **Then** | Set a value of a node (to something, to the opposite, or by so much), wait, or send you a notification. |

**More precisely** has two more options: the value has to stay beyond the limit for some time, and the rule must not run more often than you say.

## Examples

| You want | When | Only if | Then |
|---|---|---|---|
| A light while somebody moves | Motion in the hall | 18:00 to 23:00 | Relay on, wait 5 minutes, relay off |
| A switch on the wall | A click of a button | | Toggle the relay |
| Fresh air in the classroom | CO₂ rises above 1000 ppm | | Notify me |
| A lower temperature at night | 22:00 every day | | Target temperature 18 °C |

When the same rule starts again while it waits, it begins from the start. In the first example the light therefore stays on for 5 minutes after the last motion.

## Good to know

- Rules run while TOWER Playground is open. **Open at login** in **Settings** starts it with the computer.
- A node on batteries takes a change with its next report, a relay at once. See [**Why a change takes a while**](nodes.md#why-a-change-takes-a-while).
- **What the rules did**, below the list, says what each rule did and why one was left out.
- For a message to a phone, a web service or logic with more branches, use [**Flows**](flows.md).
