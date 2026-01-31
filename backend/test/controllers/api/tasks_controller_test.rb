require "test_helper"

module Api
  class TasksControllerTest < ActionDispatch::IntegrationTest
    setup do
      @task = tasks(:pending_task)
    end

    test "index returns tasks" do
      get api_tasks_url
      assert_response :success

      body = JSON.parse(response.body)
      assert body.any? { |task| task["id"] == @task.id }
    end

    test "index respects status filter" do
      get api_tasks_url, params: { status: :done }
      assert_response :success

      body = JSON.parse(response.body)
      assert body.none? { |task| task["status"] != "done" }
    end

    test "show returns a task" do
      get api_task_url(@task)
      assert_response :success

      body = JSON.parse(response.body)
      assert_equal @task.id, body["id"]
    end

    test "create builds a task" do
      assert_difference("Task.count", 1) do
        post api_tasks_url, params: { task: { title: "New Task", priority: 2, status: :pending } }
      end

      assert_response :created
    end

    test "create fails without a title" do
      post api_tasks_url, params: { task: { priority: 2, status: :pending } }

      assert_response :unprocessable_entity
      body = JSON.parse(response.body)
      assert_includes body["errors"], "Title can't be blank"
    end

    test "update modifies a task" do
      patch api_task_url(@task), params: { task: { title: "Updated" } }
      assert_response :success
      assert_equal "Updated", @task.reload.title
    end

    test "update fails without title" do
      patch api_task_url(@task), params: { task: { title: "" } }

      assert_response :unprocessable_entity
      body = JSON.parse(response.body)
      assert_includes body["errors"], "Title can't be blank"
    end

    test "destroy removes a task" do
      assert_difference("Task.count", -1) do
        delete api_task_url(@task)
      end

      assert_response :no_content
    end
  end
end
