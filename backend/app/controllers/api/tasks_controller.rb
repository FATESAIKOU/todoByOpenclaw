module Api
  class TasksController < ApplicationController
    before_action :set_task, only: [:show, :update, :destroy]

    def index
      tasks = Task.all
      tasks = tasks.with_status(params[:status]) if params[:status].present?
      tasks = tasks.query(params[:q] || params[:query])
      tasks = tasks.ordered

      render json: tasks
    end

    def show
      render json: @task
    end

    def create
      @task = Task.new(task_params)

      if @task.save
        render json: @task, status: :created
      else
        render json: { errors: @task.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def update
      if @task.update(task_params)
        render json: @task
      else
        render json: { errors: @task.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def destroy
      @task.destroy
      head :no_content
    end

    private

    def set_task
      @task = Task.find(params[:id])
    rescue ActiveRecord::RecordNotFound
      head :not_found
    end

    def task_params
      params.require(:task).permit(:title, :description, :priority, :status, :due_date)
    end
  end
end
