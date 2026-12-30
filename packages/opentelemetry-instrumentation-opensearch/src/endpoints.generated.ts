// Generated from opensearch-api-specification e6f716f397b3284e176b922836cb326d75cb19ed.
// Run: yarn workspace @sebspark/opentelemetry-instrumentation-opensearch generate:endpoints

export interface Endpoint {
  method: string
  operation: string
  route: string
}

export const ENDPOINTS: Endpoint[] = [
  {
    "method": "GET",
    "operation": "info",
    "route": "/"
  },
  {
    "method": "HEAD",
    "operation": "ping",
    "route": "/"
  },
  {
    "method": "GET",
    "operation": "indices.get_alias",
    "route": "/_alias"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/_alias"
  },
  {
    "method": "GET",
    "operation": "indices.get_alias",
    "route": "/_alias/{name}"
  },
  {
    "method": "HEAD",
    "operation": "indices.exists_alias",
    "route": "/_alias/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.put_alias",
    "route": "/_alias/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/_alias/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.get_alias",
    "route": "/_aliases"
  },
  {
    "method": "POST",
    "operation": "indices.update_aliases",
    "route": "/_aliases"
  },
  {
    "method": "POST",
    "operation": "indices.put_alias",
    "route": "/_aliases/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/_aliases/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.analyze",
    "route": "/_analyze"
  },
  {
    "method": "POST",
    "operation": "indices.analyze",
    "route": "/_analyze"
  },
  {
    "method": "POST",
    "operation": "block_cache.prune",
    "route": "/_blockcache/prune"
  },
  {
    "method": "POST",
    "operation": "bulk",
    "route": "/_bulk"
  },
  {
    "method": "PUT",
    "operation": "bulk",
    "route": "/_bulk"
  },
  {
    "method": "POST",
    "operation": "bulk_stream",
    "route": "/_bulk/stream"
  },
  {
    "method": "PUT",
    "operation": "bulk_stream",
    "route": "/_bulk/stream"
  },
  {
    "method": "POST",
    "operation": "indices.clear_cache",
    "route": "/_cache/clear"
  },
  {
    "method": "GET",
    "operation": "cat.help",
    "route": "/_cat"
  },
  {
    "method": "GET",
    "operation": "cat.aliases",
    "route": "/_cat/aliases"
  },
  {
    "method": "GET",
    "operation": "cat.aliases",
    "route": "/_cat/aliases/{name}"
  },
  {
    "method": "GET",
    "operation": "cat.allocation",
    "route": "/_cat/allocation"
  },
  {
    "method": "GET",
    "operation": "cat.allocation",
    "route": "/_cat/allocation/{node_id}"
  },
  {
    "method": "GET",
    "operation": "cat.cluster_manager",
    "route": "/_cat/cluster_manager"
  },
  {
    "method": "GET",
    "operation": "cat.count",
    "route": "/_cat/count"
  },
  {
    "method": "GET",
    "operation": "cat.count",
    "route": "/_cat/count/{index}"
  },
  {
    "method": "GET",
    "operation": "cat.fielddata",
    "route": "/_cat/fielddata"
  },
  {
    "method": "GET",
    "operation": "cat.fielddata",
    "route": "/_cat/fielddata/{fields}"
  },
  {
    "method": "GET",
    "operation": "cat.health",
    "route": "/_cat/health"
  },
  {
    "method": "GET",
    "operation": "cat.indices",
    "route": "/_cat/indices"
  },
  {
    "method": "GET",
    "operation": "cat.indices",
    "route": "/_cat/indices/{index}"
  },
  {
    "method": "GET",
    "operation": "cat.master",
    "route": "/_cat/master"
  },
  {
    "method": "GET",
    "operation": "cat.nodeattrs",
    "route": "/_cat/nodeattrs"
  },
  {
    "method": "GET",
    "operation": "cat.nodes",
    "route": "/_cat/nodes"
  },
  {
    "method": "GET",
    "operation": "cat.pending_tasks",
    "route": "/_cat/pending_tasks"
  },
  {
    "method": "GET",
    "operation": "cat.pit_segments",
    "route": "/_cat/pit_segments"
  },
  {
    "method": "GET",
    "operation": "cat.all_pit_segments",
    "route": "/_cat/pit_segments/_all"
  },
  {
    "method": "GET",
    "operation": "cat.plugins",
    "route": "/_cat/plugins"
  },
  {
    "method": "GET",
    "operation": "cat.recovery",
    "route": "/_cat/recovery"
  },
  {
    "method": "GET",
    "operation": "cat.recovery",
    "route": "/_cat/recovery/{index}"
  },
  {
    "method": "GET",
    "operation": "cat.repositories",
    "route": "/_cat/repositories"
  },
  {
    "method": "GET",
    "operation": "cat.segment_replication",
    "route": "/_cat/segment_replication"
  },
  {
    "method": "GET",
    "operation": "cat.segment_replication",
    "route": "/_cat/segment_replication/{index}"
  },
  {
    "method": "GET",
    "operation": "cat.segments",
    "route": "/_cat/segments"
  },
  {
    "method": "GET",
    "operation": "cat.segments",
    "route": "/_cat/segments/{index}"
  },
  {
    "method": "GET",
    "operation": "cat.shards",
    "route": "/_cat/shards"
  },
  {
    "method": "GET",
    "operation": "cat.shards",
    "route": "/_cat/shards/{index}"
  },
  {
    "method": "GET",
    "operation": "cat.snapshots",
    "route": "/_cat/snapshots"
  },
  {
    "method": "GET",
    "operation": "cat.snapshots",
    "route": "/_cat/snapshots/{repository}"
  },
  {
    "method": "GET",
    "operation": "cat.tasks",
    "route": "/_cat/tasks"
  },
  {
    "method": "GET",
    "operation": "cat.templates",
    "route": "/_cat/templates"
  },
  {
    "method": "GET",
    "operation": "cat.templates",
    "route": "/_cat/templates/{name}"
  },
  {
    "method": "GET",
    "operation": "cat.thread_pool",
    "route": "/_cat/thread_pool"
  },
  {
    "method": "GET",
    "operation": "cat.thread_pool",
    "route": "/_cat/thread_pool/{thread_pool_patterns}"
  },
  {
    "method": "POST",
    "operation": "indices.close",
    "route": "/_close"
  },
  {
    "method": "GET",
    "operation": "cluster.allocation_explain",
    "route": "/_cluster/allocation/explain"
  },
  {
    "method": "POST",
    "operation": "cluster.allocation_explain",
    "route": "/_cluster/allocation/explain"
  },
  {
    "method": "DELETE",
    "operation": "cluster.delete_decommission_awareness",
    "route": "/_cluster/decommission/awareness"
  },
  {
    "method": "GET",
    "operation": "cluster.get_decommission_awareness",
    "route": "/_cluster/decommission/awareness/{awareness_attribute_name}/_status"
  },
  {
    "method": "PUT",
    "operation": "cluster.put_decommission_awareness",
    "route": "/_cluster/decommission/awareness/{awareness_attribute_name}/{awareness_attribute_value}"
  },
  {
    "method": "GET",
    "operation": "cluster.get_deployment",
    "route": "/_cluster/deployment"
  },
  {
    "method": "GET",
    "operation": "cluster.get_deployment",
    "route": "/_cluster/deployment/{deployment_id}"
  },
  {
    "method": "POST",
    "operation": "cluster.transition_deployment",
    "route": "/_cluster/deployment/{deployment_id}/{action}"
  },
  {
    "method": "GET",
    "operation": "cluster.health",
    "route": "/_cluster/health"
  },
  {
    "method": "GET",
    "operation": "cluster.health",
    "route": "/_cluster/health/{index}"
  },
  {
    "method": "GET",
    "operation": "cluster.pending_tasks",
    "route": "/_cluster/pending_tasks"
  },
  {
    "method": "POST",
    "operation": "cluster.reroute",
    "route": "/_cluster/reroute"
  },
  {
    "method": "DELETE",
    "operation": "cluster.delete_weighted_routing",
    "route": "/_cluster/routing/awareness/{attribute}/weights"
  },
  {
    "method": "GET",
    "operation": "cluster.get_weighted_routing",
    "route": "/_cluster/routing/awareness/{attribute}/weights"
  },
  {
    "method": "PUT",
    "operation": "cluster.put_weighted_routing",
    "route": "/_cluster/routing/awareness/{attribute}/weights"
  },
  {
    "method": "DELETE",
    "operation": "cluster.delete_weighted_routing",
    "route": "/_cluster/routing/awareness/weights"
  },
  {
    "method": "GET",
    "operation": "cluster.get_settings",
    "route": "/_cluster/settings"
  },
  {
    "method": "PUT",
    "operation": "cluster.put_settings",
    "route": "/_cluster/settings"
  },
  {
    "method": "GET",
    "operation": "cluster.describe_settings",
    "route": "/_cluster/settings/_describe"
  },
  {
    "method": "GET",
    "operation": "cluster.state",
    "route": "/_cluster/state"
  },
  {
    "method": "GET",
    "operation": "cluster.state",
    "route": "/_cluster/state/{metric}"
  },
  {
    "method": "GET",
    "operation": "cluster.state",
    "route": "/_cluster/state/{metric}/{index}"
  },
  {
    "method": "GET",
    "operation": "cluster.stats",
    "route": "/_cluster/stats"
  },
  {
    "method": "GET",
    "operation": "cluster.stats",
    "route": "/_cluster/stats/{metric}/{index_metric}/nodes/{node_id}"
  },
  {
    "method": "GET",
    "operation": "cluster.stats",
    "route": "/_cluster/stats/{metric}/nodes/{node_id}"
  },
  {
    "method": "GET",
    "operation": "cluster.stats",
    "route": "/_cluster/stats/nodes/{node_id}"
  },
  {
    "method": "DELETE",
    "operation": "cluster.delete_voting_config_exclusions",
    "route": "/_cluster/voting_config_exclusions"
  },
  {
    "method": "POST",
    "operation": "cluster.post_voting_config_exclusions",
    "route": "/_cluster/voting_config_exclusions"
  },
  {
    "method": "POST",
    "operation": "cluster.post_voting_config_exclusions",
    "route": "/_cluster/voting_config_exclusions/{node_name}"
  },
  {
    "method": "GET",
    "operation": "cluster.get_component_template",
    "route": "/_component_template"
  },
  {
    "method": "DELETE",
    "operation": "cluster.delete_component_template",
    "route": "/_component_template/{name}"
  },
  {
    "method": "GET",
    "operation": "cluster.get_component_template",
    "route": "/_component_template/{name}"
  },
  {
    "method": "HEAD",
    "operation": "cluster.exists_component_template",
    "route": "/_component_template/{name}"
  },
  {
    "method": "POST",
    "operation": "cluster.put_component_template",
    "route": "/_component_template/{name}"
  },
  {
    "method": "PUT",
    "operation": "cluster.put_component_template",
    "route": "/_component_template/{name}"
  },
  {
    "method": "GET",
    "operation": "count",
    "route": "/_count"
  },
  {
    "method": "POST",
    "operation": "count",
    "route": "/_count"
  },
  {
    "method": "GET",
    "operation": "dangling_indices.list_dangling_indices",
    "route": "/_dangling"
  },
  {
    "method": "DELETE",
    "operation": "dangling_indices.delete_dangling_index",
    "route": "/_dangling/{index_uuid}"
  },
  {
    "method": "POST",
    "operation": "dangling_indices.import_dangling_index",
    "route": "/_dangling/{index_uuid}"
  },
  {
    "method": "GET",
    "operation": "indices.get_data_stream",
    "route": "/_data_stream"
  },
  {
    "method": "POST",
    "operation": "indices.modify_data_stream",
    "route": "/_data_stream/_modify"
  },
  {
    "method": "GET",
    "operation": "indices.data_streams_stats",
    "route": "/_data_stream/_stats"
  },
  {
    "method": "DELETE",
    "operation": "indices.delete_data_stream",
    "route": "/_data_stream/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.get_data_stream",
    "route": "/_data_stream/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.create_data_stream",
    "route": "/_data_stream/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.data_streams_stats",
    "route": "/_data_stream/{name}/_stats"
  },
  {
    "method": "POST",
    "operation": "delete_by_query_rethrottle",
    "route": "/_delete_by_query/{task_id}/_rethrottle"
  },
  {
    "method": "GET",
    "operation": "field_caps",
    "route": "/_field_caps"
  },
  {
    "method": "POST",
    "operation": "field_caps",
    "route": "/_field_caps"
  },
  {
    "method": "POST",
    "operation": "file_cache.prune",
    "route": "/_filecache/prune"
  },
  {
    "method": "GET",
    "operation": "indices.flush",
    "route": "/_flush"
  },
  {
    "method": "POST",
    "operation": "indices.flush",
    "route": "/_flush"
  },
  {
    "method": "GET",
    "operation": "indices.synced_flush",
    "route": "/_flush/synced"
  },
  {
    "method": "POST",
    "operation": "indices.synced_flush",
    "route": "/_flush/synced"
  },
  {
    "method": "POST",
    "operation": "indices.forcemerge",
    "route": "/_forcemerge"
  },
  {
    "method": "GET",
    "operation": "indices.get_index_template",
    "route": "/_index_template"
  },
  {
    "method": "POST",
    "operation": "indices.simulate_template",
    "route": "/_index_template/_simulate"
  },
  {
    "method": "POST",
    "operation": "indices.simulate_index_template",
    "route": "/_index_template/_simulate_index/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.simulate_template",
    "route": "/_index_template/_simulate/{name}"
  },
  {
    "method": "DELETE",
    "operation": "indices.delete_index_template",
    "route": "/_index_template/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.get_index_template",
    "route": "/_index_template/{name}"
  },
  {
    "method": "HEAD",
    "operation": "indices.exists_index_template",
    "route": "/_index_template/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.put_index_template",
    "route": "/_index_template/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_index_template",
    "route": "/_index_template/{name}"
  },
  {
    "method": "GET",
    "operation": "ingest.get_pipeline",
    "route": "/_ingest/pipeline"
  },
  {
    "method": "GET",
    "operation": "ingest.simulate",
    "route": "/_ingest/pipeline/_simulate"
  },
  {
    "method": "POST",
    "operation": "ingest.simulate",
    "route": "/_ingest/pipeline/_simulate"
  },
  {
    "method": "DELETE",
    "operation": "ingest.delete_pipeline",
    "route": "/_ingest/pipeline/{id}"
  },
  {
    "method": "GET",
    "operation": "ingest.get_pipeline",
    "route": "/_ingest/pipeline/{id}"
  },
  {
    "method": "PUT",
    "operation": "ingest.put_pipeline",
    "route": "/_ingest/pipeline/{id}"
  },
  {
    "method": "GET",
    "operation": "ingest.simulate",
    "route": "/_ingest/pipeline/{id}/_simulate"
  },
  {
    "method": "POST",
    "operation": "ingest.simulate",
    "route": "/_ingest/pipeline/{id}/_simulate"
  },
  {
    "method": "GET",
    "operation": "ingest.processor_grok",
    "route": "/_ingest/processor/grok"
  },
  {
    "method": "GET",
    "operation": "insights.top_queries",
    "route": "/_insights/top_queries"
  },
  {
    "method": "GET",
    "operation": "list.help",
    "route": "/_list"
  },
  {
    "method": "GET",
    "operation": "list.indices",
    "route": "/_list/indices"
  },
  {
    "method": "GET",
    "operation": "list.indices",
    "route": "/_list/indices/{index}"
  },
  {
    "method": "GET",
    "operation": "list.shards",
    "route": "/_list/shards"
  },
  {
    "method": "GET",
    "operation": "list.shards",
    "route": "/_list/shards/{index}"
  },
  {
    "method": "GET",
    "operation": "list.wlm_stats",
    "route": "/_list/wlm_stats"
  },
  {
    "method": "GET",
    "operation": "list.wlm_stats",
    "route": "/_list/wlm_stats/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "list.wlm_stats",
    "route": "/_list/wlm_stats/{node_id}/stats/{workload_group_id}"
  },
  {
    "method": "GET",
    "operation": "list.wlm_stats",
    "route": "/_list/wlm_stats/stats/{workload_group_id}"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_default_store",
    "route": "/_ltr"
  },
  {
    "method": "GET",
    "operation": "ltr.list_stores",
    "route": "/_ltr"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_default_store",
    "route": "/_ltr"
  },
  {
    "method": "GET",
    "operation": "ltr.cache_stats",
    "route": "/_ltr/_cachestats"
  },
  {
    "method": "POST",
    "operation": "ltr.clear_cache",
    "route": "/_ltr/_clearcache"
  },
  {
    "method": "GET",
    "operation": "ltr.search_features",
    "route": "/_ltr/_feature"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_feature",
    "route": "/_ltr/_feature/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_feature",
    "route": "/_ltr/_feature/{id}"
  },
  {
    "method": "POST",
    "operation": "ltr.update_feature",
    "route": "/_ltr/_feature/{id}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_feature",
    "route": "/_ltr/_feature/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.search_featuresets",
    "route": "/_ltr/_featureset"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_featureset",
    "route": "/_ltr/_featureset/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_featureset",
    "route": "/_ltr/_featureset/{id}"
  },
  {
    "method": "POST",
    "operation": "ltr.update_featureset",
    "route": "/_ltr/_featureset/{id}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_featureset",
    "route": "/_ltr/_featureset/{id}"
  },
  {
    "method": "POST",
    "operation": "ltr.add_features_to_set",
    "route": "/_ltr/_featureset/{name}/_addfeatures"
  },
  {
    "method": "POST",
    "operation": "ltr.add_features_to_set_by_query",
    "route": "/_ltr/_featureset/{name}/_addfeatures/{query}"
  },
  {
    "method": "POST",
    "operation": "ltr.create_model_from_set",
    "route": "/_ltr/_featureset/{name}/_createmodel"
  },
  {
    "method": "GET",
    "operation": "ltr.search_models",
    "route": "/_ltr/_model"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_model",
    "route": "/_ltr/_model/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_model",
    "route": "/_ltr/_model/{id}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_model",
    "route": "/_ltr/_model/{id}"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_store",
    "route": "/_ltr/{store}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_store",
    "route": "/_ltr/{store}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_store",
    "route": "/_ltr/{store}"
  },
  {
    "method": "POST",
    "operation": "ltr.clear_cache",
    "route": "/_ltr/{store}/_clearcache"
  },
  {
    "method": "GET",
    "operation": "ltr.search_features",
    "route": "/_ltr/{store}/_feature"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_feature",
    "route": "/_ltr/{store}/_feature/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_feature",
    "route": "/_ltr/{store}/_feature/{id}"
  },
  {
    "method": "POST",
    "operation": "ltr.update_feature",
    "route": "/_ltr/{store}/_feature/{id}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_feature",
    "route": "/_ltr/{store}/_feature/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.search_featuresets",
    "route": "/_ltr/{store}/_featureset"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_featureset",
    "route": "/_ltr/{store}/_featureset/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_featureset",
    "route": "/_ltr/{store}/_featureset/{id}"
  },
  {
    "method": "POST",
    "operation": "ltr.update_featureset",
    "route": "/_ltr/{store}/_featureset/{id}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_featureset",
    "route": "/_ltr/{store}/_featureset/{id}"
  },
  {
    "method": "POST",
    "operation": "ltr.add_features_to_set",
    "route": "/_ltr/{store}/_featureset/{name}/_addfeatures"
  },
  {
    "method": "POST",
    "operation": "ltr.add_features_to_set_by_query",
    "route": "/_ltr/{store}/_featureset/{name}/_addfeatures/{query}"
  },
  {
    "method": "POST",
    "operation": "ltr.create_model_from_set",
    "route": "/_ltr/{store}/_featureset/{name}/_createmodel"
  },
  {
    "method": "GET",
    "operation": "ltr.search_models",
    "route": "/_ltr/{store}/_model"
  },
  {
    "method": "DELETE",
    "operation": "ltr.delete_model",
    "route": "/_ltr/{store}/_model/{id}"
  },
  {
    "method": "GET",
    "operation": "ltr.get_model",
    "route": "/_ltr/{store}/_model/{id}"
  },
  {
    "method": "PUT",
    "operation": "ltr.create_model",
    "route": "/_ltr/{store}/_model/{id}"
  },
  {
    "method": "GET",
    "operation": "indices.get_mapping",
    "route": "/_mapping"
  },
  {
    "method": "GET",
    "operation": "indices.get_field_mapping",
    "route": "/_mapping/field/{fields}"
  },
  {
    "method": "GET",
    "operation": "indices.get_mapping",
    "route": "/_mappings"
  },
  {
    "method": "GET",
    "operation": "mget",
    "route": "/_mget"
  },
  {
    "method": "POST",
    "operation": "mget",
    "route": "/_mget"
  },
  {
    "method": "GET",
    "operation": "msearch",
    "route": "/_msearch"
  },
  {
    "method": "POST",
    "operation": "msearch",
    "route": "/_msearch"
  },
  {
    "method": "GET",
    "operation": "msearch_template",
    "route": "/_msearch/template"
  },
  {
    "method": "POST",
    "operation": "msearch_template",
    "route": "/_msearch/template"
  },
  {
    "method": "GET",
    "operation": "mtermvectors",
    "route": "/_mtermvectors"
  },
  {
    "method": "POST",
    "operation": "mtermvectors",
    "route": "/_mtermvectors"
  },
  {
    "method": "GET",
    "operation": "nodes.info",
    "route": "/_nodes"
  },
  {
    "method": "GET",
    "operation": "nodes.info",
    "route": "/_nodes/{node_id_or_metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.info",
    "route": "/_nodes/{node_id}/{metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.hot_threads",
    "route": "/_nodes/{node_id}/hot_threads"
  },
  {
    "method": "GET",
    "operation": "nodes.info",
    "route": "/_nodes/{node_id}/info/{metric}"
  },
  {
    "method": "POST",
    "operation": "nodes.reload_secure_settings",
    "route": "/_nodes/{node_id}/reload_secure_settings"
  },
  {
    "method": "GET",
    "operation": "nodes.stats",
    "route": "/_nodes/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "nodes.stats",
    "route": "/_nodes/{node_id}/stats/{metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.stats",
    "route": "/_nodes/{node_id}/stats/{metric}/{index_metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.usage",
    "route": "/_nodes/{node_id}/usage"
  },
  {
    "method": "GET",
    "operation": "nodes.usage",
    "route": "/_nodes/{node_id}/usage/{metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.hot_threads",
    "route": "/_nodes/hot_threads"
  },
  {
    "method": "POST",
    "operation": "nodes.reload_secure_settings",
    "route": "/_nodes/reload_secure_settings"
  },
  {
    "method": "GET",
    "operation": "nodes.stats",
    "route": "/_nodes/stats"
  },
  {
    "method": "GET",
    "operation": "nodes.stats",
    "route": "/_nodes/stats/{metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.stats",
    "route": "/_nodes/stats/{metric}/{index_metric}"
  },
  {
    "method": "GET",
    "operation": "nodes.usage",
    "route": "/_nodes/usage"
  },
  {
    "method": "GET",
    "operation": "nodes.usage",
    "route": "/_nodes/usage/{metric}"
  },
  {
    "method": "POST",
    "operation": "indices.open",
    "route": "/_open"
  },
  {
    "method": "GET",
    "operation": "security.get_sslinfo",
    "route": "/_opendistro/_security/sslinfo"
  },
  {
    "method": "POST",
    "operation": "asynchronous_search.search",
    "route": "/_plugins/_asynchronous_search"
  },
  {
    "method": "DELETE",
    "operation": "asynchronous_search.delete",
    "route": "/_plugins/_asynchronous_search/{id}"
  },
  {
    "method": "GET",
    "operation": "asynchronous_search.get",
    "route": "/_plugins/_asynchronous_search/{id}"
  },
  {
    "method": "GET",
    "operation": "asynchronous_search.stats",
    "route": "/_plugins/_asynchronous_search/stats"
  },
  {
    "method": "POST",
    "operation": "flow_framework.create",
    "route": "/_plugins/_flow_framework/workflow"
  },
  {
    "method": "GET",
    "operation": "flow_framework.search",
    "route": "/_plugins/_flow_framework/workflow/_search"
  },
  {
    "method": "POST",
    "operation": "flow_framework.search",
    "route": "/_plugins/_flow_framework/workflow/_search"
  },
  {
    "method": "GET",
    "operation": "flow_framework.get_steps",
    "route": "/_plugins/_flow_framework/workflow/_steps"
  },
  {
    "method": "DELETE",
    "operation": "flow_framework.delete",
    "route": "/_plugins/_flow_framework/workflow/{workflow_id}"
  },
  {
    "method": "GET",
    "operation": "flow_framework.get",
    "route": "/_plugins/_flow_framework/workflow/{workflow_id}"
  },
  {
    "method": "PUT",
    "operation": "flow_framework.update",
    "route": "/_plugins/_flow_framework/workflow/{workflow_id}"
  },
  {
    "method": "POST",
    "operation": "flow_framework.deprovision",
    "route": "/_plugins/_flow_framework/workflow/{workflow_id}/_deprovision"
  },
  {
    "method": "POST",
    "operation": "flow_framework.provision",
    "route": "/_plugins/_flow_framework/workflow/{workflow_id}/_provision"
  },
  {
    "method": "GET",
    "operation": "flow_framework.get_status",
    "route": "/_plugins/_flow_framework/workflow/{workflow_id}/_status"
  },
  {
    "method": "GET",
    "operation": "flow_framework.search_state",
    "route": "/_plugins/_flow_framework/workflow/state/_search"
  },
  {
    "method": "POST",
    "operation": "flow_framework.search_state",
    "route": "/_plugins/_flow_framework/workflow/state/_search"
  },
  {
    "method": "POST",
    "operation": "ism.add_policy",
    "route": "/_plugins/_ism/add"
  },
  {
    "method": "POST",
    "operation": "ism.add_policy",
    "route": "/_plugins/_ism/add/{index}"
  },
  {
    "method": "POST",
    "operation": "ism.change_policy",
    "route": "/_plugins/_ism/change_policy"
  },
  {
    "method": "POST",
    "operation": "ism.change_policy",
    "route": "/_plugins/_ism/change_policy/{index}"
  },
  {
    "method": "GET",
    "operation": "ism.explain_policy",
    "route": "/_plugins/_ism/explain"
  },
  {
    "method": "POST",
    "operation": "ism.explain_policy",
    "route": "/_plugins/_ism/explain"
  },
  {
    "method": "GET",
    "operation": "ism.explain_policy",
    "route": "/_plugins/_ism/explain/{index}"
  },
  {
    "method": "POST",
    "operation": "ism.explain_policy",
    "route": "/_plugins/_ism/explain/{index}"
  },
  {
    "method": "GET",
    "operation": "ism.get_policies",
    "route": "/_plugins/_ism/policies"
  },
  {
    "method": "PUT",
    "operation": "ism.put_policies",
    "route": "/_plugins/_ism/policies"
  },
  {
    "method": "DELETE",
    "operation": "ism.delete_policy",
    "route": "/_plugins/_ism/policies/{policy_id}"
  },
  {
    "method": "GET",
    "operation": "ism.get_policy",
    "route": "/_plugins/_ism/policies/{policy_id}"
  },
  {
    "method": "HEAD",
    "operation": "ism.exists_policy",
    "route": "/_plugins/_ism/policies/{policy_id}"
  },
  {
    "method": "PUT",
    "operation": "ism.put_policy",
    "route": "/_plugins/_ism/policies/{policy_id}"
  },
  {
    "method": "POST",
    "operation": "ism.remove_policy",
    "route": "/_plugins/_ism/remove"
  },
  {
    "method": "POST",
    "operation": "ism.remove_policy",
    "route": "/_plugins/_ism/remove/{index}"
  },
  {
    "method": "POST",
    "operation": "ism.retry_index",
    "route": "/_plugins/_ism/retry"
  },
  {
    "method": "POST",
    "operation": "ism.retry_index",
    "route": "/_plugins/_ism/retry/{index}"
  },
  {
    "method": "GET",
    "operation": "knn.stats",
    "route": "/_plugins/_knn/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "knn.stats",
    "route": "/_plugins/_knn/{node_id}/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "knn.search_models",
    "route": "/_plugins/_knn/models/_search"
  },
  {
    "method": "POST",
    "operation": "knn.search_models",
    "route": "/_plugins/_knn/models/_search"
  },
  {
    "method": "POST",
    "operation": "knn.train_model",
    "route": "/_plugins/_knn/models/_train"
  },
  {
    "method": "DELETE",
    "operation": "knn.delete_model",
    "route": "/_plugins/_knn/models/{model_id}"
  },
  {
    "method": "GET",
    "operation": "knn.get_model",
    "route": "/_plugins/_knn/models/{model_id}"
  },
  {
    "method": "POST",
    "operation": "knn.train_model",
    "route": "/_plugins/_knn/models/{model_id}/_train"
  },
  {
    "method": "GET",
    "operation": "knn.stats",
    "route": "/_plugins/_knn/stats"
  },
  {
    "method": "GET",
    "operation": "knn.stats",
    "route": "/_plugins/_knn/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "knn.warmup",
    "route": "/_plugins/_knn/warmup/{index}"
  },
  {
    "method": "GET",
    "operation": "ltr.stats",
    "route": "/_plugins/_ltr/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "ltr.stats",
    "route": "/_plugins/_ltr/{node_id}/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "ltr.stats",
    "route": "/_plugins/_ltr/stats"
  },
  {
    "method": "GET",
    "operation": "ltr.stats",
    "route": "/_plugins/_ltr/stats/{stat}"
  },
  {
    "method": "POST",
    "operation": "ml.execute_algorithm",
    "route": "/_plugins/_ml/_execute/{algorithm_name}"
  },
  {
    "method": "POST",
    "operation": "ml.predict",
    "route": "/_plugins/_ml/_predict/{algorithm_name}/{model_id}"
  },
  {
    "method": "POST",
    "operation": "ml.train_predict",
    "route": "/_plugins/_ml/_train_predict/{algorithm_name}"
  },
  {
    "method": "POST",
    "operation": "ml.train",
    "route": "/_plugins/_ml/_train/{algorithm_name}"
  },
  {
    "method": "GET",
    "operation": "ml.get_stats",
    "route": "/_plugins/_ml/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "ml.get_stats",
    "route": "/_plugins/_ml/{node_id}/stats/{stat}"
  },
  {
    "method": "POST",
    "operation": "ml.register_agents",
    "route": "/_plugins/_ml/agents/_register"
  },
  {
    "method": "GET",
    "operation": "ml.search_agents",
    "route": "/_plugins/_ml/agents/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_agents",
    "route": "/_plugins/_ml/agents/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_agent",
    "route": "/_plugins/_ml/agents/{agent_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_agent",
    "route": "/_plugins/_ml/agents/{agent_id}"
  },
  {
    "method": "POST",
    "operation": "ml.execute_agent",
    "route": "/_plugins/_ml/agents/{agent_id}/_execute"
  },
  {
    "method": "POST",
    "operation": "ml.execute_agent_stream",
    "route": "/_plugins/_ml/agents/{agent_id}/_execute/stream"
  },
  {
    "method": "POST",
    "operation": "ml.create_connector",
    "route": "/_plugins/_ml/connectors/_create"
  },
  {
    "method": "GET",
    "operation": "ml.search_connectors",
    "route": "/_plugins/_ml/connectors/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_connectors",
    "route": "/_plugins/_ml/connectors/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_connector",
    "route": "/_plugins/_ml/connectors/{connector_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_connector",
    "route": "/_plugins/_ml/connectors/{connector_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_connector",
    "route": "/_plugins/_ml/connectors/{connector_id}"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_controller",
    "route": "/_plugins/_ml/controllers/{model_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_controller",
    "route": "/_plugins/_ml/controllers/{model_id}"
  },
  {
    "method": "POST",
    "operation": "ml.create_controller",
    "route": "/_plugins/_ml/controllers/{model_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_controller",
    "route": "/_plugins/_ml/controllers/{model_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_all_memories",
    "route": "/_plugins/_ml/memory"
  },
  {
    "method": "POST",
    "operation": "ml.create_memory",
    "route": "/_plugins/_ml/memory"
  },
  {
    "method": "POST",
    "operation": "ml.create_memory_container",
    "route": "/_plugins/_ml/memory_containers/_create"
  },
  {
    "method": "GET",
    "operation": "ml.search_memory_container",
    "route": "/_plugins/_ml/memory_containers/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_memory_container",
    "route": "/_plugins/_ml/memory_containers/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_memory_container",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_memory_container",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_memory_container",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}"
  },
  {
    "method": "POST",
    "operation": "ml.add_agentic_memory",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories"
  },
  {
    "method": "POST",
    "operation": "ml.delete_agentic_memory_query",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/_delete_by_query"
  },
  {
    "method": "GET",
    "operation": "ml.search_agentic_memory",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_agentic_memory",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/{id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_agentic_memory",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/{id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_agentic_memory",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/{id}"
  },
  {
    "method": "POST",
    "operation": "ml.create_memory_container_session",
    "route": "/_plugins/_ml/memory_containers/{memory_container_id}/memories/sessions"
  },
  {
    "method": "GET",
    "operation": "ml.search_memory",
    "route": "/_plugins/_ml/memory/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_memory",
    "route": "/_plugins/_ml/memory/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_memory",
    "route": "/_plugins/_ml/memory/{memory_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_memory",
    "route": "/_plugins/_ml/memory/{memory_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_memory",
    "route": "/_plugins/_ml/memory/{memory_id}"
  },
  {
    "method": "GET",
    "operation": "ml.search_message",
    "route": "/_plugins/_ml/memory/{memory_id}/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_message",
    "route": "/_plugins/_ml/memory/{memory_id}/_search"
  },
  {
    "method": "GET",
    "operation": "ml.get_all_messages",
    "route": "/_plugins/_ml/memory/{memory_id}/messages"
  },
  {
    "method": "POST",
    "operation": "ml.create_message",
    "route": "/_plugins/_ml/memory/{memory_id}/messages"
  },
  {
    "method": "GET",
    "operation": "ml.get_message",
    "route": "/_plugins/_ml/memory/message/{message_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_message",
    "route": "/_plugins/_ml/memory/message/{message_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_message_traces",
    "route": "/_plugins/_ml/memory/message/{message_id}/traces"
  },
  {
    "method": "POST",
    "operation": "ml.register_model_group",
    "route": "/_plugins/_ml/model_groups/_register"
  },
  {
    "method": "GET",
    "operation": "ml.search_model_group",
    "route": "/_plugins/_ml/model_groups/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_model_group",
    "route": "/_plugins/_ml/model_groups/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_model_group",
    "route": "/_plugins/_ml/model_groups/{model_group_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_model_group",
    "route": "/_plugins/_ml/model_groups/{model_group_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_model_group",
    "route": "/_plugins/_ml/model_groups/{model_group_id}"
  },
  {
    "method": "POST",
    "operation": "ml.register_model",
    "route": "/_plugins/_ml/models/_register"
  },
  {
    "method": "POST",
    "operation": "ml.register_model_meta",
    "route": "/_plugins/_ml/models/_register_meta"
  },
  {
    "method": "GET",
    "operation": "ml.search_models",
    "route": "/_plugins/_ml/models/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_models",
    "route": "/_plugins/_ml/models/_search"
  },
  {
    "method": "POST",
    "operation": "ml.undeploy_model",
    "route": "/_plugins/_ml/models/_undeploy"
  },
  {
    "method": "POST",
    "operation": "ml.unload_model",
    "route": "/_plugins/_ml/models/_unload"
  },
  {
    "method": "POST",
    "operation": "ml.upload_model",
    "route": "/_plugins/_ml/models/_upload"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_model",
    "route": "/_plugins/_ml/models/{model_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_model",
    "route": "/_plugins/_ml/models/{model_id}"
  },
  {
    "method": "PUT",
    "operation": "ml.update_model",
    "route": "/_plugins/_ml/models/{model_id}"
  },
  {
    "method": "POST",
    "operation": "ml.deploy_model",
    "route": "/_plugins/_ml/models/{model_id}/_deploy"
  },
  {
    "method": "POST",
    "operation": "ml.load_model",
    "route": "/_plugins/_ml/models/{model_id}/_load"
  },
  {
    "method": "POST",
    "operation": "ml.predict_model",
    "route": "/_plugins/_ml/models/{model_id}/_predict"
  },
  {
    "method": "POST",
    "operation": "ml.predict_model_stream",
    "route": "/_plugins/_ml/models/{model_id}/_predict/stream"
  },
  {
    "method": "POST",
    "operation": "ml.undeploy_model",
    "route": "/_plugins/_ml/models/{model_id}/_undeploy"
  },
  {
    "method": "POST",
    "operation": "ml.unload_model",
    "route": "/_plugins/_ml/models/{model_id}/_unload"
  },
  {
    "method": "POST",
    "operation": "ml.chunk_model",
    "route": "/_plugins/_ml/models/{model_id}/chunk/{chunk_number}"
  },
  {
    "method": "POST",
    "operation": "ml.upload_chunk",
    "route": "/_plugins/_ml/models/{model_id}/upload_chunk/{chunk_number}"
  },
  {
    "method": "POST",
    "operation": "ml.create_model_meta",
    "route": "/_plugins/_ml/models/meta"
  },
  {
    "method": "GET",
    "operation": "ml.get_profile",
    "route": "/_plugins/_ml/profile"
  },
  {
    "method": "GET",
    "operation": "ml.get_profile_models",
    "route": "/_plugins/_ml/profile/models"
  },
  {
    "method": "GET",
    "operation": "ml.get_profile_models",
    "route": "/_plugins/_ml/profile/models/{model_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_profile_tasks",
    "route": "/_plugins/_ml/profile/tasks"
  },
  {
    "method": "GET",
    "operation": "ml.get_profile_tasks",
    "route": "/_plugins/_ml/profile/tasks/{task_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_stats",
    "route": "/_plugins/_ml/stats"
  },
  {
    "method": "GET",
    "operation": "ml.get_stats",
    "route": "/_plugins/_ml/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "ml.search_tasks",
    "route": "/_plugins/_ml/tasks/_search"
  },
  {
    "method": "POST",
    "operation": "ml.search_tasks",
    "route": "/_plugins/_ml/tasks/_search"
  },
  {
    "method": "DELETE",
    "operation": "ml.delete_task",
    "route": "/_plugins/_ml/tasks/{task_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_task",
    "route": "/_plugins/_ml/tasks/{task_id}"
  },
  {
    "method": "GET",
    "operation": "ml.get_all_tools",
    "route": "/_plugins/_ml/tools"
  },
  {
    "method": "POST",
    "operation": "ml.execute_tool",
    "route": "/_plugins/_ml/tools/_execute/{tool_name}"
  },
  {
    "method": "GET",
    "operation": "ml.get_tool",
    "route": "/_plugins/_ml/tools/{tool_name}"
  },
  {
    "method": "GET",
    "operation": "neural.stats",
    "route": "/_plugins/_neural/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "neural.stats",
    "route": "/_plugins/_neural/{node_id}/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "neural.stats",
    "route": "/_plugins/_neural/stats"
  },
  {
    "method": "GET",
    "operation": "neural.stats",
    "route": "/_plugins/_neural/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "notifications.list_channels",
    "route": "/_plugins/_notifications/channels"
  },
  {
    "method": "DELETE",
    "operation": "notifications.delete_configs",
    "route": "/_plugins/_notifications/configs"
  },
  {
    "method": "GET",
    "operation": "notifications.get_configs",
    "route": "/_plugins/_notifications/configs"
  },
  {
    "method": "POST",
    "operation": "notifications.create_config",
    "route": "/_plugins/_notifications/configs"
  },
  {
    "method": "DELETE",
    "operation": "notifications.delete_config",
    "route": "/_plugins/_notifications/configs/{config_id}"
  },
  {
    "method": "GET",
    "operation": "notifications.get_config",
    "route": "/_plugins/_notifications/configs/{config_id}"
  },
  {
    "method": "PUT",
    "operation": "notifications.update_config",
    "route": "/_plugins/_notifications/configs/{config_id}"
  },
  {
    "method": "GET",
    "operation": "notifications.send_test",
    "route": "/_plugins/_notifications/feature/test/{config_id}"
  },
  {
    "method": "POST",
    "operation": "notifications.send_test",
    "route": "/_plugins/_notifications/feature/test/{config_id}"
  },
  {
    "method": "GET",
    "operation": "notifications.list_features",
    "route": "/_plugins/_notifications/features"
  },
  {
    "method": "GET",
    "operation": "observability.get_localstats",
    "route": "/_plugins/_observability/_local/stats"
  },
  {
    "method": "DELETE",
    "operation": "observability.delete_objects",
    "route": "/_plugins/_observability/object"
  },
  {
    "method": "GET",
    "operation": "observability.list_objects",
    "route": "/_plugins/_observability/object"
  },
  {
    "method": "POST",
    "operation": "observability.create_object",
    "route": "/_plugins/_observability/object"
  },
  {
    "method": "DELETE",
    "operation": "observability.delete_object",
    "route": "/_plugins/_observability/object/{object_id}"
  },
  {
    "method": "GET",
    "operation": "observability.get_object",
    "route": "/_plugins/_observability/object/{object_id}"
  },
  {
    "method": "PUT",
    "operation": "observability.update_object",
    "route": "/_plugins/_observability/object/{object_id}"
  },
  {
    "method": "POST",
    "operation": "ppl.query",
    "route": "/_plugins/_ppl"
  },
  {
    "method": "POST",
    "operation": "ppl.explain",
    "route": "/_plugins/_ppl/_explain"
  },
  {
    "method": "GET",
    "operation": "ppl.get_stats",
    "route": "/_plugins/_ppl/stats"
  },
  {
    "method": "POST",
    "operation": "ppl.post_stats",
    "route": "/_plugins/_ppl/stats"
  },
  {
    "method": "GET",
    "operation": "query.datasources_list",
    "route": "/_plugins/_query/_datasources"
  },
  {
    "method": "POST",
    "operation": "query.datasources_create",
    "route": "/_plugins/_query/_datasources"
  },
  {
    "method": "PUT",
    "operation": "query.datasources_update",
    "route": "/_plugins/_query/_datasources"
  },
  {
    "method": "DELETE",
    "operation": "query.datasource_delete",
    "route": "/_plugins/_query/_datasources/{datasource_name}"
  },
  {
    "method": "GET",
    "operation": "query.datasource_retrieve",
    "route": "/_plugins/_query/_datasources/{datasource_name}"
  },
  {
    "method": "PUT",
    "operation": "sql.settings",
    "route": "/_plugins/_query/settings"
  },
  {
    "method": "POST",
    "operation": "ism.refresh_search_analyzers",
    "route": "/_plugins/_refresh_search_analyzers/{index}"
  },
  {
    "method": "DELETE",
    "operation": "replication.delete_replication_rule",
    "route": "/_plugins/_replication/_autofollow"
  },
  {
    "method": "POST",
    "operation": "replication.create_replication_rule",
    "route": "/_plugins/_replication/_autofollow"
  },
  {
    "method": "POST",
    "operation": "replication.pause",
    "route": "/_plugins/_replication/{index}/_pause"
  },
  {
    "method": "POST",
    "operation": "replication.resume",
    "route": "/_plugins/_replication/{index}/_resume"
  },
  {
    "method": "PUT",
    "operation": "replication.start",
    "route": "/_plugins/_replication/{index}/_start"
  },
  {
    "method": "GET",
    "operation": "replication.status",
    "route": "/_plugins/_replication/{index}/_status"
  },
  {
    "method": "POST",
    "operation": "replication.stop",
    "route": "/_plugins/_replication/{index}/_stop"
  },
  {
    "method": "PUT",
    "operation": "replication.update_settings",
    "route": "/_plugins/_replication/{index}/_update"
  },
  {
    "method": "GET",
    "operation": "replication.autofollow_stats",
    "route": "/_plugins/_replication/autofollow_stats"
  },
  {
    "method": "GET",
    "operation": "replication.follower_stats",
    "route": "/_plugins/_replication/follower_stats"
  },
  {
    "method": "GET",
    "operation": "replication.leader_stats",
    "route": "/_plugins/_replication/leader_stats"
  },
  {
    "method": "DELETE",
    "operation": "rollups.delete",
    "route": "/_plugins/_rollup/jobs/{id}"
  },
  {
    "method": "GET",
    "operation": "rollups.get",
    "route": "/_plugins/_rollup/jobs/{id}"
  },
  {
    "method": "PUT",
    "operation": "rollups.put",
    "route": "/_plugins/_rollup/jobs/{id}"
  },
  {
    "method": "GET",
    "operation": "rollups.explain",
    "route": "/_plugins/_rollup/jobs/{id}/_explain"
  },
  {
    "method": "POST",
    "operation": "rollups.start",
    "route": "/_plugins/_rollup/jobs/{id}/_start"
  },
  {
    "method": "POST",
    "operation": "rollups.stop",
    "route": "/_plugins/_rollup/jobs/{id}/_stop"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_node_stats",
    "route": "/_plugins/_search_relevance/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_node_stats",
    "route": "/_plugins/_search_relevance/{node_id}/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_experiments",
    "route": "/_plugins/_search_relevance/experiments"
  },
  {
    "method": "PUT",
    "operation": "search_relevance.put_experiments",
    "route": "/_plugins/_search_relevance/experiments"
  },
  {
    "method": "GET",
    "operation": "search_relevance.experiments_search",
    "route": "/_plugins/_search_relevance/experiments/_search"
  },
  {
    "method": "POST",
    "operation": "search_relevance.experiments_search",
    "route": "/_plugins/_search_relevance/experiments/_search"
  },
  {
    "method": "DELETE",
    "operation": "search_relevance.delete_experiments",
    "route": "/_plugins/_search_relevance/experiments/{experiment_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_experiments",
    "route": "/_plugins/_search_relevance/experiments/{experiment_id}"
  },
  {
    "method": "PATCH",
    "operation": "search_relevance.patch_experiment",
    "route": "/_plugins/_search_relevance/experiments/{experiment_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.validate_experiments",
    "route": "/_plugins/_search_relevance/experiments/{experiment_id}/validate"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_scheduled_experiments",
    "route": "/_plugins/_search_relevance/experiments/schedule"
  },
  {
    "method": "POST",
    "operation": "search_relevance.post_scheduled_experiments",
    "route": "/_plugins/_search_relevance/experiments/schedule"
  },
  {
    "method": "DELETE",
    "operation": "search_relevance.delete_scheduled_experiments",
    "route": "/_plugins/_search_relevance/experiments/schedule/{experiment_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_scheduled_experiments",
    "route": "/_plugins/_search_relevance/experiments/schedule/{experiment_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_judgments",
    "route": "/_plugins/_search_relevance/judgments"
  },
  {
    "method": "PUT",
    "operation": "search_relevance.put_judgments",
    "route": "/_plugins/_search_relevance/judgments"
  },
  {
    "method": "GET",
    "operation": "search_relevance.judgments_search",
    "route": "/_plugins/_search_relevance/judgments/_search"
  },
  {
    "method": "POST",
    "operation": "search_relevance.judgments_search",
    "route": "/_plugins/_search_relevance/judgments/_search"
  },
  {
    "method": "DELETE",
    "operation": "search_relevance.delete_judgments",
    "route": "/_plugins/_search_relevance/judgments/{judgment_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_judgments",
    "route": "/_plugins/_search_relevance/judgments/{judgment_id}"
  },
  {
    "method": "PUT",
    "operation": "search_relevance.update_judgment_ratings",
    "route": "/_plugins/_search_relevance/judgments/{judgment_id}"
  },
  {
    "method": "POST",
    "operation": "search_relevance.retry_judgments",
    "route": "/_plugins/_search_relevance/judgments/{judgment_id}/_retry"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_query_sets",
    "route": "/_plugins/_search_relevance/query_sets"
  },
  {
    "method": "POST",
    "operation": "search_relevance.post_query_sets",
    "route": "/_plugins/_search_relevance/query_sets"
  },
  {
    "method": "PUT",
    "operation": "search_relevance.put_query_sets",
    "route": "/_plugins/_search_relevance/query_sets"
  },
  {
    "method": "GET",
    "operation": "search_relevance.query_sets_search",
    "route": "/_plugins/_search_relevance/query_sets/_search"
  },
  {
    "method": "POST",
    "operation": "search_relevance.query_sets_search",
    "route": "/_plugins/_search_relevance/query_sets/_search"
  },
  {
    "method": "DELETE",
    "operation": "search_relevance.delete_query_sets",
    "route": "/_plugins/_search_relevance/query_sets/{query_set_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_query_sets",
    "route": "/_plugins/_search_relevance/query_sets/{query_set_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_search_configurations",
    "route": "/_plugins/_search_relevance/search_configurations"
  },
  {
    "method": "PUT",
    "operation": "search_relevance.put_search_configurations",
    "route": "/_plugins/_search_relevance/search_configurations"
  },
  {
    "method": "GET",
    "operation": "search_relevance.search_configurations_search",
    "route": "/_plugins/_search_relevance/search_configurations/_search"
  },
  {
    "method": "POST",
    "operation": "search_relevance.search_configurations_search",
    "route": "/_plugins/_search_relevance/search_configurations/_search"
  },
  {
    "method": "DELETE",
    "operation": "search_relevance.delete_search_configurations",
    "route": "/_plugins/_search_relevance/search_configurations/{search_configuration_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_search_configurations",
    "route": "/_plugins/_search_relevance/search_configurations/{search_configuration_id}"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_stats",
    "route": "/_plugins/_search_relevance/stats"
  },
  {
    "method": "GET",
    "operation": "search_relevance.get_stats",
    "route": "/_plugins/_search_relevance/stats/{stat}"
  },
  {
    "method": "GET",
    "operation": "security_analytics.get_alerts",
    "route": "/_plugins/_security_analytics/alerts"
  },
  {
    "method": "GET",
    "operation": "security_analytics.get_findings",
    "route": "/_plugins/_security_analytics/findings/_search"
  },
  {
    "method": "GET",
    "operation": "security_analytics.search_finding_correlations",
    "route": "/_plugins/_security_analytics/findings/correlate"
  },
  {
    "method": "GET",
    "operation": "security.config_upgrade_check",
    "route": "/_plugins/_security/api/_upgrade_check"
  },
  {
    "method": "POST",
    "operation": "security.config_upgrade_perform",
    "route": "/_plugins/_security/api/_upgrade_perform"
  },
  {
    "method": "GET",
    "operation": "security.get_account_details",
    "route": "/_plugins/_security/api/account"
  },
  {
    "method": "PUT",
    "operation": "security.change_password",
    "route": "/_plugins/_security/api/account"
  },
  {
    "method": "GET",
    "operation": "security.get_action_groups",
    "route": "/_plugins/_security/api/actiongroups"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_action_groups",
    "route": "/_plugins/_security/api/actiongroups"
  },
  {
    "method": "PUT",
    "operation": "security.create_action_groups",
    "route": "/_plugins/_security/api/actiongroups"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_action_group",
    "route": "/_plugins/_security/api/actiongroups/{action_group}"
  },
  {
    "method": "GET",
    "operation": "security.get_action_group",
    "route": "/_plugins/_security/api/actiongroups/{action_group}"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_action_group",
    "route": "/_plugins/_security/api/actiongroups/{action_group}"
  },
  {
    "method": "PUT",
    "operation": "security.create_action_group",
    "route": "/_plugins/_security/api/actiongroups/{action_group}"
  },
  {
    "method": "GET",
    "operation": "security.get_allowlist",
    "route": "/_plugins/_security/api/allowlist"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_allowlist",
    "route": "/_plugins/_security/api/allowlist"
  },
  {
    "method": "PUT",
    "operation": "security.create_allowlist",
    "route": "/_plugins/_security/api/allowlist"
  },
  {
    "method": "GET",
    "operation": "security.get_api_keys",
    "route": "/_plugins/_security/api/apitokens"
  },
  {
    "method": "POST",
    "operation": "security.create_api_key",
    "route": "/_plugins/_security/api/apitokens"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_api_key",
    "route": "/_plugins/_security/api/apitokens/{id}"
  },
  {
    "method": "GET",
    "operation": "security.get_audit_configuration",
    "route": "/_plugins/_security/api/audit"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_audit_configuration",
    "route": "/_plugins/_security/api/audit"
  },
  {
    "method": "PUT",
    "operation": "security.update_audit_configuration",
    "route": "/_plugins/_security/api/audit/config"
  },
  {
    "method": "POST",
    "operation": "security.authtoken",
    "route": "/_plugins/_security/api/authtoken"
  },
  {
    "method": "DELETE",
    "operation": "security.flush_cache",
    "route": "/_plugins/_security/api/cache"
  },
  {
    "method": "GET",
    "operation": "security.get_all_certificates",
    "route": "/_plugins/_security/api/certificates"
  },
  {
    "method": "GET",
    "operation": "security.get_node_certificates",
    "route": "/_plugins/_security/api/certificates/{node_id}"
  },
  {
    "method": "POST",
    "operation": "security.generate_obo_token",
    "route": "/_plugins/_security/api/generateonbehalfoftoken"
  },
  {
    "method": "GET",
    "operation": "security.get_users",
    "route": "/_plugins/_security/api/internalusers"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_users",
    "route": "/_plugins/_security/api/internalusers"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_user",
    "route": "/_plugins/_security/api/internalusers/{username}"
  },
  {
    "method": "GET",
    "operation": "security.get_user",
    "route": "/_plugins/_security/api/internalusers/{username}"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_user",
    "route": "/_plugins/_security/api/internalusers/{username}"
  },
  {
    "method": "PUT",
    "operation": "security.create_user",
    "route": "/_plugins/_security/api/internalusers/{username}"
  },
  {
    "method": "POST",
    "operation": "security.generate_user_token",
    "route": "/_plugins/_security/api/internalusers/{username}/authtoken"
  },
  {
    "method": "POST",
    "operation": "security.migrate",
    "route": "/_plugins/_security/api/migrate"
  },
  {
    "method": "GET",
    "operation": "security.get_distinguished_names",
    "route": "/_plugins/_security/api/nodesdn"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_distinguished_names",
    "route": "/_plugins/_security/api/nodesdn"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_distinguished_name",
    "route": "/_plugins/_security/api/nodesdn/{cluster_name}"
  },
  {
    "method": "GET",
    "operation": "security.get_distinguished_name",
    "route": "/_plugins/_security/api/nodesdn/{cluster_name}"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_distinguished_name",
    "route": "/_plugins/_security/api/nodesdn/{cluster_name}"
  },
  {
    "method": "PUT",
    "operation": "security.update_distinguished_name",
    "route": "/_plugins/_security/api/nodesdn/{cluster_name}"
  },
  {
    "method": "GET",
    "operation": "security.get_permissions_info",
    "route": "/_plugins/_security/api/permissionsinfo"
  },
  {
    "method": "GET",
    "operation": "security.get_roles",
    "route": "/_plugins/_security/api/roles"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_roles",
    "route": "/_plugins/_security/api/roles"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_role",
    "route": "/_plugins/_security/api/roles/{role}"
  },
  {
    "method": "GET",
    "operation": "security.get_role",
    "route": "/_plugins/_security/api/roles/{role}"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_role",
    "route": "/_plugins/_security/api/roles/{role}"
  },
  {
    "method": "PUT",
    "operation": "security.create_role",
    "route": "/_plugins/_security/api/roles/{role}"
  },
  {
    "method": "GET",
    "operation": "security.get_role_mappings",
    "route": "/_plugins/_security/api/rolesmapping"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_role_mappings",
    "route": "/_plugins/_security/api/rolesmapping"
  },
  {
    "method": "PUT",
    "operation": "security.create_role_mappings",
    "route": "/_plugins/_security/api/rolesmapping"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_role_mapping",
    "route": "/_plugins/_security/api/rolesmapping/{role}"
  },
  {
    "method": "GET",
    "operation": "security.get_role_mapping",
    "route": "/_plugins/_security/api/rolesmapping/{role}"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_role_mapping",
    "route": "/_plugins/_security/api/rolesmapping/{role}"
  },
  {
    "method": "PUT",
    "operation": "security.create_role_mapping",
    "route": "/_plugins/_security/api/rolesmapping/{role}"
  },
  {
    "method": "GET",
    "operation": "security.get_configuration",
    "route": "/_plugins/_security/api/securityconfig"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_configuration",
    "route": "/_plugins/_security/api/securityconfig"
  },
  {
    "method": "PUT",
    "operation": "security.update_configuration",
    "route": "/_plugins/_security/api/securityconfig/config"
  },
  {
    "method": "GET",
    "operation": "security.get_certificates",
    "route": "/_plugins/_security/api/ssl/certs"
  },
  {
    "method": "PUT",
    "operation": "security.reload_http_certificates",
    "route": "/_plugins/_security/api/ssl/http/reloadcerts"
  },
  {
    "method": "PUT",
    "operation": "security.reload_transport_certificates",
    "route": "/_plugins/_security/api/ssl/transport/reloadcerts"
  },
  {
    "method": "GET",
    "operation": "security.get_tenancy_config",
    "route": "/_plugins/_security/api/tenancy/config"
  },
  {
    "method": "PUT",
    "operation": "security.create_update_tenancy_config",
    "route": "/_plugins/_security/api/tenancy/config"
  },
  {
    "method": "GET",
    "operation": "security.get_tenants",
    "route": "/_plugins/_security/api/tenants"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_tenants",
    "route": "/_plugins/_security/api/tenants"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_tenant",
    "route": "/_plugins/_security/api/tenants/{tenant}"
  },
  {
    "method": "GET",
    "operation": "security.get_tenant",
    "route": "/_plugins/_security/api/tenants/{tenant}"
  },
  {
    "method": "PATCH",
    "operation": "security.patch_tenant",
    "route": "/_plugins/_security/api/tenants/{tenant}"
  },
  {
    "method": "PUT",
    "operation": "security.create_tenant",
    "route": "/_plugins/_security/api/tenants/{tenant}"
  },
  {
    "method": "GET",
    "operation": "security.get_users_legacy",
    "route": "/_plugins/_security/api/user"
  },
  {
    "method": "DELETE",
    "operation": "security.delete_user_legacy",
    "route": "/_plugins/_security/api/user/{username}"
  },
  {
    "method": "GET",
    "operation": "security.get_user_legacy",
    "route": "/_plugins/_security/api/user/{username}"
  },
  {
    "method": "PUT",
    "operation": "security.create_user_legacy",
    "route": "/_plugins/_security/api/user/{username}"
  },
  {
    "method": "POST",
    "operation": "security.generate_user_token_legacy",
    "route": "/_plugins/_security/api/user/{username}/authtoken"
  },
  {
    "method": "GET",
    "operation": "security.validate",
    "route": "/_plugins/_security/api/validate"
  },
  {
    "method": "GET",
    "operation": "security.authinfo",
    "route": "/_plugins/_security/authinfo"
  },
  {
    "method": "POST",
    "operation": "security.authinfo",
    "route": "/_plugins/_security/authinfo"
  },
  {
    "method": "GET",
    "operation": "security.get_dashboards_info",
    "route": "/_plugins/_security/dashboardsinfo"
  },
  {
    "method": "POST",
    "operation": "security.post_dashboards_info",
    "route": "/_plugins/_security/dashboardsinfo"
  },
  {
    "method": "GET",
    "operation": "security.health",
    "route": "/_plugins/_security/health"
  },
  {
    "method": "POST",
    "operation": "security.health",
    "route": "/_plugins/_security/health"
  },
  {
    "method": "GET",
    "operation": "security.tenant_info",
    "route": "/_plugins/_security/tenantinfo"
  },
  {
    "method": "POST",
    "operation": "security.tenant_info",
    "route": "/_plugins/_security/tenantinfo"
  },
  {
    "method": "GET",
    "operation": "security.who_am_i",
    "route": "/_plugins/_security/whoami"
  },
  {
    "method": "POST",
    "operation": "security.who_am_i",
    "route": "/_plugins/_security/whoami"
  },
  {
    "method": "GET",
    "operation": "security.who_am_i_protected",
    "route": "/_plugins/_security/whoamiprotected"
  },
  {
    "method": "GET",
    "operation": "sm.get_policies",
    "route": "/_plugins/_sm/policies"
  },
  {
    "method": "DELETE",
    "operation": "sm.delete_policy",
    "route": "/_plugins/_sm/policies/{policy_name}"
  },
  {
    "method": "GET",
    "operation": "sm.get_policy",
    "route": "/_plugins/_sm/policies/{policy_name}"
  },
  {
    "method": "POST",
    "operation": "sm.create_policy",
    "route": "/_plugins/_sm/policies/{policy_name}"
  },
  {
    "method": "PUT",
    "operation": "sm.update_policy",
    "route": "/_plugins/_sm/policies/{policy_name}"
  },
  {
    "method": "GET",
    "operation": "sm.explain_policy",
    "route": "/_plugins/_sm/policies/{policy_name}/_explain"
  },
  {
    "method": "POST",
    "operation": "sm.start_policy",
    "route": "/_plugins/_sm/policies/{policy_name}/_start"
  },
  {
    "method": "POST",
    "operation": "sm.stop_policy",
    "route": "/_plugins/_sm/policies/{policy_name}/_stop"
  },
  {
    "method": "POST",
    "operation": "sql.query",
    "route": "/_plugins/_sql"
  },
  {
    "method": "POST",
    "operation": "sql.explain",
    "route": "/_plugins/_sql/_explain"
  },
  {
    "method": "POST",
    "operation": "sql.close",
    "route": "/_plugins/_sql/close"
  },
  {
    "method": "GET",
    "operation": "sql.get_stats",
    "route": "/_plugins/_sql/stats"
  },
  {
    "method": "POST",
    "operation": "sql.post_stats",
    "route": "/_plugins/_sql/stats"
  },
  {
    "method": "GET",
    "operation": "transforms.search",
    "route": "/_plugins/_transform"
  },
  {
    "method": "POST",
    "operation": "transforms.preview",
    "route": "/_plugins/_transform/_preview"
  },
  {
    "method": "DELETE",
    "operation": "transforms.delete",
    "route": "/_plugins/_transform/{id}"
  },
  {
    "method": "GET",
    "operation": "transforms.get",
    "route": "/_plugins/_transform/{id}"
  },
  {
    "method": "PUT",
    "operation": "transforms.put",
    "route": "/_plugins/_transform/{id}"
  },
  {
    "method": "GET",
    "operation": "transforms.explain",
    "route": "/_plugins/_transform/{id}/_explain"
  },
  {
    "method": "POST",
    "operation": "transforms.start",
    "route": "/_plugins/_transform/{id}/_start"
  },
  {
    "method": "POST",
    "operation": "transforms.stop",
    "route": "/_plugins/_transform/{id}/_stop"
  },
  {
    "method": "GET",
    "operation": "geospatial.get_upload_stats",
    "route": "/_plugins/geospatial/_upload/stats"
  },
  {
    "method": "POST",
    "operation": "geospatial.geojson_upload_post",
    "route": "/_plugins/geospatial/geojson/_upload"
  },
  {
    "method": "PUT",
    "operation": "geospatial.geojson_upload_put",
    "route": "/_plugins/geospatial/geojson/_upload"
  },
  {
    "method": "GET",
    "operation": "geospatial.get_ip2geo_datasource",
    "route": "/_plugins/geospatial/ip2geo/datasource"
  },
  {
    "method": "DELETE",
    "operation": "geospatial.delete_ip2geo_datasource",
    "route": "/_plugins/geospatial/ip2geo/datasource/{name}"
  },
  {
    "method": "GET",
    "operation": "geospatial.get_ip2geo_datasource",
    "route": "/_plugins/geospatial/ip2geo/datasource/{name}"
  },
  {
    "method": "PUT",
    "operation": "geospatial.put_ip2geo_datasource",
    "route": "/_plugins/geospatial/ip2geo/datasource/{name}"
  },
  {
    "method": "PUT",
    "operation": "geospatial.put_ip2geo_datasource_settings",
    "route": "/_plugins/geospatial/ip2geo/datasource/{name}/_settings"
  },
  {
    "method": "POST",
    "operation": "ubi.initialize",
    "route": "/_plugins/ubi/initialize"
  },
  {
    "method": "GET",
    "operation": "rank_eval",
    "route": "/_rank_eval"
  },
  {
    "method": "POST",
    "operation": "rank_eval",
    "route": "/_rank_eval"
  },
  {
    "method": "GET",
    "operation": "indices.recovery",
    "route": "/_recovery"
  },
  {
    "method": "GET",
    "operation": "indices.refresh",
    "route": "/_refresh"
  },
  {
    "method": "POST",
    "operation": "indices.refresh",
    "route": "/_refresh"
  },
  {
    "method": "POST",
    "operation": "reindex",
    "route": "/_reindex"
  },
  {
    "method": "POST",
    "operation": "reindex_rethrottle",
    "route": "/_reindex/{task_id}/_rethrottle"
  },
  {
    "method": "GET",
    "operation": "cluster.remote_info",
    "route": "/_remote/info"
  },
  {
    "method": "POST",
    "operation": "remote_store.restore",
    "route": "/_remotestore/_restore"
  },
  {
    "method": "GET",
    "operation": "remote_store.metadata",
    "route": "/_remotestore/metadata/{index}"
  },
  {
    "method": "GET",
    "operation": "remote_store.metadata",
    "route": "/_remotestore/metadata/{index}/{shard_id}"
  },
  {
    "method": "GET",
    "operation": "remote_store.stats",
    "route": "/_remotestore/stats/{index}"
  },
  {
    "method": "GET",
    "operation": "remote_store.stats",
    "route": "/_remotestore/stats/{index}/{shard_id}"
  },
  {
    "method": "GET",
    "operation": "render_search_template",
    "route": "/_render/template"
  },
  {
    "method": "POST",
    "operation": "render_search_template",
    "route": "/_render/template"
  },
  {
    "method": "GET",
    "operation": "render_search_template",
    "route": "/_render/template/{id}"
  },
  {
    "method": "POST",
    "operation": "render_search_template",
    "route": "/_render/template/{id}"
  },
  {
    "method": "GET",
    "operation": "indices.resolve_index",
    "route": "/_resolve/index/{name}"
  },
  {
    "method": "GET",
    "operation": "rules.list",
    "route": "/_rules/{feature_type}/"
  },
  {
    "method": "PUT",
    "operation": "rules.create",
    "route": "/_rules/{feature_type}/"
  },
  {
    "method": "DELETE",
    "operation": "rules.delete",
    "route": "/_rules/{feature_type}/{id}"
  },
  {
    "method": "GET",
    "operation": "rules.get",
    "route": "/_rules/{feature_type}/{id}"
  },
  {
    "method": "PUT",
    "operation": "rules.update",
    "route": "/_rules/{feature_type}/{id}"
  },
  {
    "method": "GET",
    "operation": "get_script_context",
    "route": "/_script_context"
  },
  {
    "method": "GET",
    "operation": "get_script_languages",
    "route": "/_script_language"
  },
  {
    "method": "DELETE",
    "operation": "delete_script",
    "route": "/_scripts/{id}"
  },
  {
    "method": "GET",
    "operation": "get_script",
    "route": "/_scripts/{id}"
  },
  {
    "method": "POST",
    "operation": "put_script",
    "route": "/_scripts/{id}"
  },
  {
    "method": "PUT",
    "operation": "put_script",
    "route": "/_scripts/{id}"
  },
  {
    "method": "POST",
    "operation": "put_script",
    "route": "/_scripts/{id}/{context}"
  },
  {
    "method": "PUT",
    "operation": "put_script",
    "route": "/_scripts/{id}/{context}"
  },
  {
    "method": "GET",
    "operation": "scripts_painless_context",
    "route": "/_scripts/painless/_context"
  },
  {
    "method": "GET",
    "operation": "scripts_painless_execute",
    "route": "/_scripts/painless/_execute"
  },
  {
    "method": "POST",
    "operation": "scripts_painless_execute",
    "route": "/_scripts/painless/_execute"
  },
  {
    "method": "GET",
    "operation": "search",
    "route": "/_search"
  },
  {
    "method": "POST",
    "operation": "search",
    "route": "/_search"
  },
  {
    "method": "GET",
    "operation": "search_shards",
    "route": "/_search_shards"
  },
  {
    "method": "POST",
    "operation": "search_shards",
    "route": "/_search_shards"
  },
  {
    "method": "GET",
    "operation": "search_pipeline.get",
    "route": "/_search/pipeline"
  },
  {
    "method": "DELETE",
    "operation": "search_pipeline.delete",
    "route": "/_search/pipeline/{id}"
  },
  {
    "method": "GET",
    "operation": "search_pipeline.get",
    "route": "/_search/pipeline/{id}"
  },
  {
    "method": "PUT",
    "operation": "search_pipeline.put",
    "route": "/_search/pipeline/{id}"
  },
  {
    "method": "DELETE",
    "operation": "delete_pit",
    "route": "/_search/point_in_time"
  },
  {
    "method": "DELETE",
    "operation": "delete_all_pits",
    "route": "/_search/point_in_time/_all"
  },
  {
    "method": "GET",
    "operation": "get_all_pits",
    "route": "/_search/point_in_time/_all"
  },
  {
    "method": "DELETE",
    "operation": "clear_scroll",
    "route": "/_search/scroll"
  },
  {
    "method": "GET",
    "operation": "scroll",
    "route": "/_search/scroll"
  },
  {
    "method": "POST",
    "operation": "scroll",
    "route": "/_search/scroll"
  },
  {
    "method": "DELETE",
    "operation": "clear_scroll",
    "route": "/_search/scroll/{scroll_id}"
  },
  {
    "method": "GET",
    "operation": "scroll",
    "route": "/_search/scroll/{scroll_id}"
  },
  {
    "method": "POST",
    "operation": "scroll",
    "route": "/_search/scroll/{scroll_id}"
  },
  {
    "method": "GET",
    "operation": "search_template",
    "route": "/_search/template"
  },
  {
    "method": "POST",
    "operation": "search_template",
    "route": "/_search/template"
  },
  {
    "method": "GET",
    "operation": "indices.segments",
    "route": "/_segments"
  },
  {
    "method": "GET",
    "operation": "indices.get_settings",
    "route": "/_settings"
  },
  {
    "method": "PUT",
    "operation": "indices.put_settings",
    "route": "/_settings"
  },
  {
    "method": "GET",
    "operation": "indices.get_settings",
    "route": "/_settings/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.shard_stores",
    "route": "/_shard_stores"
  },
  {
    "method": "GET",
    "operation": "snapshot.get_repository",
    "route": "/_snapshot"
  },
  {
    "method": "GET",
    "operation": "snapshot.status",
    "route": "/_snapshot/_status"
  },
  {
    "method": "DELETE",
    "operation": "snapshot.delete_repository",
    "route": "/_snapshot/{repository}"
  },
  {
    "method": "GET",
    "operation": "snapshot.get_repository",
    "route": "/_snapshot/{repository}"
  },
  {
    "method": "POST",
    "operation": "snapshot.create_repository",
    "route": "/_snapshot/{repository}"
  },
  {
    "method": "PUT",
    "operation": "snapshot.create_repository",
    "route": "/_snapshot/{repository}"
  },
  {
    "method": "POST",
    "operation": "snapshot.cleanup_repository",
    "route": "/_snapshot/{repository}/_cleanup"
  },
  {
    "method": "GET",
    "operation": "snapshot.status",
    "route": "/_snapshot/{repository}/_status"
  },
  {
    "method": "POST",
    "operation": "snapshot.verify_repository",
    "route": "/_snapshot/{repository}/_verify"
  },
  {
    "method": "DELETE",
    "operation": "snapshot.delete",
    "route": "/_snapshot/{repository}/{snapshot}"
  },
  {
    "method": "GET",
    "operation": "snapshot.get",
    "route": "/_snapshot/{repository}/{snapshot}"
  },
  {
    "method": "POST",
    "operation": "snapshot.create",
    "route": "/_snapshot/{repository}/{snapshot}"
  },
  {
    "method": "PUT",
    "operation": "snapshot.create",
    "route": "/_snapshot/{repository}/{snapshot}"
  },
  {
    "method": "PUT",
    "operation": "snapshot.clone",
    "route": "/_snapshot/{repository}/{snapshot}/_clone/{target_snapshot}"
  },
  {
    "method": "POST",
    "operation": "snapshot.restore",
    "route": "/_snapshot/{repository}/{snapshot}/_restore"
  },
  {
    "method": "GET",
    "operation": "snapshot.status",
    "route": "/_snapshot/{repository}/{snapshot}/_status"
  },
  {
    "method": "GET",
    "operation": "snapshot.status",
    "route": "/_snapshot/{repository}/{snapshot}/{index}/_status"
  },
  {
    "method": "GET",
    "operation": "indices.stats",
    "route": "/_stats"
  },
  {
    "method": "GET",
    "operation": "indices.stats",
    "route": "/_stats/{metric}"
  },
  {
    "method": "GET",
    "operation": "tasks.list",
    "route": "/_tasks"
  },
  {
    "method": "POST",
    "operation": "tasks.cancel",
    "route": "/_tasks/_cancel"
  },
  {
    "method": "DELETE",
    "operation": "tasks.delete",
    "route": "/_tasks/{task_id}"
  },
  {
    "method": "GET",
    "operation": "tasks.get",
    "route": "/_tasks/{task_id}"
  },
  {
    "method": "POST",
    "operation": "tasks.cancel",
    "route": "/_tasks/{task_id}/_cancel"
  },
  {
    "method": "GET",
    "operation": "indices.get_template",
    "route": "/_template"
  },
  {
    "method": "DELETE",
    "operation": "indices.delete_template",
    "route": "/_template/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.get_template",
    "route": "/_template/{name}"
  },
  {
    "method": "HEAD",
    "operation": "indices.exists_template",
    "route": "/_template/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.put_template",
    "route": "/_template/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_template",
    "route": "/_template/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.tier_cancel",
    "route": "/_tier/_cancel/{index}"
  },
  {
    "method": "GET",
    "operation": "indices.list_tier_status",
    "route": "/_tier/all"
  },
  {
    "method": "POST",
    "operation": "update_by_query_rethrottle",
    "route": "/_update_by_query/{task_id}/_rethrottle"
  },
  {
    "method": "GET",
    "operation": "indices.get_upgrade",
    "route": "/_upgrade"
  },
  {
    "method": "POST",
    "operation": "indices.upgrade",
    "route": "/_upgrade"
  },
  {
    "method": "GET",
    "operation": "indices.validate_query",
    "route": "/_validate/query"
  },
  {
    "method": "POST",
    "operation": "indices.validate_query",
    "route": "/_validate/query"
  },
  {
    "method": "GET",
    "operation": "wlm.stats",
    "route": "/_wlm/{node_id}/stats"
  },
  {
    "method": "GET",
    "operation": "wlm.stats",
    "route": "/_wlm/{node_id}/stats/{workload_group_id}"
  },
  {
    "method": "GET",
    "operation": "wlm.get_query_group",
    "route": "/_wlm/query_group"
  },
  {
    "method": "PUT",
    "operation": "wlm.create_query_group",
    "route": "/_wlm/query_group"
  },
  {
    "method": "DELETE",
    "operation": "wlm.delete_query_group",
    "route": "/_wlm/query_group/{name}"
  },
  {
    "method": "GET",
    "operation": "wlm.get_query_group",
    "route": "/_wlm/query_group/{name}"
  },
  {
    "method": "PUT",
    "operation": "wlm.update_query_group",
    "route": "/_wlm/query_group/{name}"
  },
  {
    "method": "GET",
    "operation": "wlm.stats",
    "route": "/_wlm/stats"
  },
  {
    "method": "GET",
    "operation": "wlm.stats",
    "route": "/_wlm/stats/{workload_group_id}"
  },
  {
    "method": "GET",
    "operation": "wlm.get_workload_group",
    "route": "/_wlm/workload_group"
  },
  {
    "method": "PUT",
    "operation": "wlm.create_workload_group",
    "route": "/_wlm/workload_group"
  },
  {
    "method": "DELETE",
    "operation": "wlm.delete_workload_group",
    "route": "/_wlm/workload_group/{name}"
  },
  {
    "method": "GET",
    "operation": "wlm.get_workload_group",
    "route": "/_wlm/workload_group/{name}"
  },
  {
    "method": "PUT",
    "operation": "wlm.update_workload_group",
    "route": "/_wlm/workload_group/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.rollover",
    "route": "/{alias}/_rollover"
  },
  {
    "method": "POST",
    "operation": "indices.rollover",
    "route": "/{alias}/_rollover/{new_index}"
  },
  {
    "method": "DELETE",
    "operation": "indices.delete",
    "route": "/{index}"
  },
  {
    "method": "GET",
    "operation": "indices.get",
    "route": "/{index}"
  },
  {
    "method": "HEAD",
    "operation": "indices.exists",
    "route": "/{index}"
  },
  {
    "method": "PUT",
    "operation": "indices.create",
    "route": "/{index}"
  },
  {
    "method": "GET",
    "operation": "indices.get_alias",
    "route": "/{index}/_alias"
  },
  {
    "method": "HEAD",
    "operation": "indices.exists_alias",
    "route": "/{index}/_alias"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/{index}/_alias"
  },
  {
    "method": "DELETE",
    "operation": "indices.delete_alias",
    "route": "/{index}/_alias/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.get_alias",
    "route": "/{index}/_alias/{name}"
  },
  {
    "method": "HEAD",
    "operation": "indices.exists_alias",
    "route": "/{index}/_alias/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.put_alias",
    "route": "/{index}/_alias/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/{index}/_alias/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/{index}/_aliases"
  },
  {
    "method": "DELETE",
    "operation": "indices.delete_alias",
    "route": "/{index}/_aliases/{name}"
  },
  {
    "method": "POST",
    "operation": "indices.put_alias",
    "route": "/{index}/_aliases/{name}"
  },
  {
    "method": "PUT",
    "operation": "indices.put_alias",
    "route": "/{index}/_aliases/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.analyze",
    "route": "/{index}/_analyze"
  },
  {
    "method": "POST",
    "operation": "indices.analyze",
    "route": "/{index}/_analyze"
  },
  {
    "method": "PUT",
    "operation": "indices.add_block",
    "route": "/{index}/_block/{block}"
  },
  {
    "method": "POST",
    "operation": "bulk",
    "route": "/{index}/_bulk"
  },
  {
    "method": "PUT",
    "operation": "bulk",
    "route": "/{index}/_bulk"
  },
  {
    "method": "POST",
    "operation": "bulk_stream",
    "route": "/{index}/_bulk/stream"
  },
  {
    "method": "PUT",
    "operation": "bulk_stream",
    "route": "/{index}/_bulk/stream"
  },
  {
    "method": "POST",
    "operation": "indices.clear_cache",
    "route": "/{index}/_cache/clear"
  },
  {
    "method": "POST",
    "operation": "indices.clone",
    "route": "/{index}/_clone/{target}"
  },
  {
    "method": "PUT",
    "operation": "indices.clone",
    "route": "/{index}/_clone/{target}"
  },
  {
    "method": "POST",
    "operation": "indices.close",
    "route": "/{index}/_close"
  },
  {
    "method": "GET",
    "operation": "count",
    "route": "/{index}/_count"
  },
  {
    "method": "POST",
    "operation": "count",
    "route": "/{index}/_count"
  },
  {
    "method": "POST",
    "operation": "create",
    "route": "/{index}/_create/{id}"
  },
  {
    "method": "PUT",
    "operation": "create",
    "route": "/{index}/_create/{id}"
  },
  {
    "method": "POST",
    "operation": "delete_by_query",
    "route": "/{index}/_delete_by_query"
  },
  {
    "method": "POST",
    "operation": "index",
    "route": "/{index}/_doc"
  },
  {
    "method": "DELETE",
    "operation": "delete",
    "route": "/{index}/_doc/{id}"
  },
  {
    "method": "GET",
    "operation": "get",
    "route": "/{index}/_doc/{id}"
  },
  {
    "method": "HEAD",
    "operation": "exists",
    "route": "/{index}/_doc/{id}"
  },
  {
    "method": "POST",
    "operation": "index",
    "route": "/{index}/_doc/{id}"
  },
  {
    "method": "PUT",
    "operation": "index",
    "route": "/{index}/_doc/{id}"
  },
  {
    "method": "GET",
    "operation": "explain",
    "route": "/{index}/_explain/{id}"
  },
  {
    "method": "POST",
    "operation": "explain",
    "route": "/{index}/_explain/{id}"
  },
  {
    "method": "GET",
    "operation": "field_caps",
    "route": "/{index}/_field_caps"
  },
  {
    "method": "POST",
    "operation": "field_caps",
    "route": "/{index}/_field_caps"
  },
  {
    "method": "GET",
    "operation": "indices.flush",
    "route": "/{index}/_flush"
  },
  {
    "method": "POST",
    "operation": "indices.flush",
    "route": "/{index}/_flush"
  },
  {
    "method": "GET",
    "operation": "indices.synced_flush",
    "route": "/{index}/_flush/synced"
  },
  {
    "method": "POST",
    "operation": "indices.synced_flush",
    "route": "/{index}/_flush/synced"
  },
  {
    "method": "POST",
    "operation": "indices.forcemerge",
    "route": "/{index}/_forcemerge"
  },
  {
    "method": "GET",
    "operation": "indices.get_mapping",
    "route": "/{index}/_mapping"
  },
  {
    "method": "POST",
    "operation": "indices.put_mapping",
    "route": "/{index}/_mapping"
  },
  {
    "method": "PUT",
    "operation": "indices.put_mapping",
    "route": "/{index}/_mapping"
  },
  {
    "method": "GET",
    "operation": "indices.get_field_mapping",
    "route": "/{index}/_mapping/field/{fields}"
  },
  {
    "method": "GET",
    "operation": "indices.get_mapping",
    "route": "/{index}/_mappings"
  },
  {
    "method": "POST",
    "operation": "indices.put_mapping",
    "route": "/{index}/_mappings"
  },
  {
    "method": "PUT",
    "operation": "indices.put_mapping",
    "route": "/{index}/_mappings"
  },
  {
    "method": "GET",
    "operation": "mget",
    "route": "/{index}/_mget"
  },
  {
    "method": "POST",
    "operation": "mget",
    "route": "/{index}/_mget"
  },
  {
    "method": "GET",
    "operation": "msearch",
    "route": "/{index}/_msearch"
  },
  {
    "method": "POST",
    "operation": "msearch",
    "route": "/{index}/_msearch"
  },
  {
    "method": "GET",
    "operation": "msearch_template",
    "route": "/{index}/_msearch/template"
  },
  {
    "method": "POST",
    "operation": "msearch_template",
    "route": "/{index}/_msearch/template"
  },
  {
    "method": "GET",
    "operation": "mtermvectors",
    "route": "/{index}/_mtermvectors"
  },
  {
    "method": "POST",
    "operation": "mtermvectors",
    "route": "/{index}/_mtermvectors"
  },
  {
    "method": "POST",
    "operation": "indices.open",
    "route": "/{index}/_open"
  },
  {
    "method": "GET",
    "operation": "rank_eval",
    "route": "/{index}/_rank_eval"
  },
  {
    "method": "POST",
    "operation": "rank_eval",
    "route": "/{index}/_rank_eval"
  },
  {
    "method": "GET",
    "operation": "indices.recovery",
    "route": "/{index}/_recovery"
  },
  {
    "method": "GET",
    "operation": "indices.refresh",
    "route": "/{index}/_refresh"
  },
  {
    "method": "POST",
    "operation": "indices.refresh",
    "route": "/{index}/_refresh"
  },
  {
    "method": "POST",
    "operation": "indices.scale",
    "route": "/{index}/_scale"
  },
  {
    "method": "GET",
    "operation": "search",
    "route": "/{index}/_search"
  },
  {
    "method": "POST",
    "operation": "search",
    "route": "/{index}/_search"
  },
  {
    "method": "GET",
    "operation": "search_shards",
    "route": "/{index}/_search_shards"
  },
  {
    "method": "POST",
    "operation": "search_shards",
    "route": "/{index}/_search_shards"
  },
  {
    "method": "POST",
    "operation": "create_pit",
    "route": "/{index}/_search/point_in_time"
  },
  {
    "method": "GET",
    "operation": "search_template",
    "route": "/{index}/_search/template"
  },
  {
    "method": "POST",
    "operation": "search_template",
    "route": "/{index}/_search/template"
  },
  {
    "method": "GET",
    "operation": "indices.segments",
    "route": "/{index}/_segments"
  },
  {
    "method": "GET",
    "operation": "indices.get_settings",
    "route": "/{index}/_setting/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.get_settings",
    "route": "/{index}/_settings"
  },
  {
    "method": "PUT",
    "operation": "indices.put_settings",
    "route": "/{index}/_settings"
  },
  {
    "method": "GET",
    "operation": "indices.get_settings",
    "route": "/{index}/_settings/{name}"
  },
  {
    "method": "GET",
    "operation": "indices.shard_stores",
    "route": "/{index}/_shard_stores"
  },
  {
    "method": "POST",
    "operation": "indices.shrink",
    "route": "/{index}/_shrink/{target}"
  },
  {
    "method": "PUT",
    "operation": "indices.shrink",
    "route": "/{index}/_shrink/{target}"
  },
  {
    "method": "GET",
    "operation": "get_source",
    "route": "/{index}/_source/{id}"
  },
  {
    "method": "HEAD",
    "operation": "exists_source",
    "route": "/{index}/_source/{id}"
  },
  {
    "method": "POST",
    "operation": "indices.split",
    "route": "/{index}/_split/{target}"
  },
  {
    "method": "PUT",
    "operation": "indices.split",
    "route": "/{index}/_split/{target}"
  },
  {
    "method": "GET",
    "operation": "indices.stats",
    "route": "/{index}/_stats"
  },
  {
    "method": "GET",
    "operation": "indices.stats",
    "route": "/{index}/_stats/{metric}"
  },
  {
    "method": "GET",
    "operation": "termvectors",
    "route": "/{index}/_termvectors"
  },
  {
    "method": "POST",
    "operation": "termvectors",
    "route": "/{index}/_termvectors"
  },
  {
    "method": "GET",
    "operation": "termvectors",
    "route": "/{index}/_termvectors/{id}"
  },
  {
    "method": "POST",
    "operation": "termvectors",
    "route": "/{index}/_termvectors/{id}"
  },
  {
    "method": "GET",
    "operation": "indices.get_tier_status",
    "route": "/{index}/_tier"
  },
  {
    "method": "POST",
    "operation": "indices.tier_hot",
    "route": "/{index}/_tier/hot"
  },
  {
    "method": "POST",
    "operation": "indices.tier_warm",
    "route": "/{index}/_tier/warm"
  },
  {
    "method": "POST",
    "operation": "update_by_query",
    "route": "/{index}/_update_by_query"
  },
  {
    "method": "POST",
    "operation": "update",
    "route": "/{index}/_update/{id}"
  },
  {
    "method": "GET",
    "operation": "indices.get_upgrade",
    "route": "/{index}/_upgrade"
  },
  {
    "method": "POST",
    "operation": "indices.upgrade",
    "route": "/{index}/_upgrade"
  },
  {
    "method": "GET",
    "operation": "indices.validate_query",
    "route": "/{index}/_validate/query"
  },
  {
    "method": "POST",
    "operation": "indices.validate_query",
    "route": "/{index}/_validate/query"
  },
  {
    "method": "POST",
    "operation": "ingestion.pause",
    "route": "/{index}/ingestion/_pause"
  },
  {
    "method": "POST",
    "operation": "ingestion.resume",
    "route": "/{index}/ingestion/_resume"
  },
  {
    "method": "GET",
    "operation": "ingestion.get_state",
    "route": "/{index}/ingestion/_state"
  },
  {
    "method": "GET",
    "operation": "views.list",
    "route": "/views"
  },
  {
    "method": "POST",
    "operation": "views.create",
    "route": "/views"
  },
  {
    "method": "DELETE",
    "operation": "views.delete",
    "route": "/views/{view_name}"
  },
  {
    "method": "GET",
    "operation": "views.get",
    "route": "/views/{view_name}"
  },
  {
    "method": "PUT",
    "operation": "views.update",
    "route": "/views/{view_name}"
  },
  {
    "method": "GET",
    "operation": "views.search",
    "route": "/views/{view_name}/_search"
  },
  {
    "method": "POST",
    "operation": "views.search",
    "route": "/views/{view_name}/_search"
  }
]
