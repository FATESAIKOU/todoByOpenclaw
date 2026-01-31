require "test_helper"

class TaskTest < ActiveSupport::TestCase
  test "valid fixture" do
    task = tasks(:pending_task)

    assert task.valid?
    assert_equal "pending", task.status
  end

  test "title must be present" do
    task = Task.new(priority: 3, status: :pending)

    assert_not task.valid?
    assert_includes task.errors[:title], "can't be blank"
  end

  test "priority must stay within range" do
    task = Task.new(title: "Test", priority: 9, status: :pending)

    assert_not task.valid?
    assert_includes task.errors[:priority], "is not included in the list"
  end

  test "query scope matches title or description" do
    task = tasks(:pending_task)
    results = Task.query("pending")

    assert_includes results, task
  end

  test "query scope returns all when term blank" do
    results = Task.query("")

    assert_equal Task.count, results.count
  end
end
